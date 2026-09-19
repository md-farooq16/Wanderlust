require('dotenv').config();
const dns = require("dns");
try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (err) {}
const http = require("http");
const mongoose = require("mongoose");

const BASE_URL = "http://localhost:8080";
const dbUrl = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/wanderlust";

function makeMultipart(fields, boundary = "----WebKitFormBoundary7MA4YWxkTrZu0gW") {
    let body = "";
    for (const [key, value] of Object.entries(fields)) {
        body += `--${boundary}\r\n`;
        body += `Content-Disposition: form-data; name="${key}"\r\n\r\n`;
        body += `${value}\r\n`;
    }
    body += `--${boundary}--\r\n`;
    return {
        buffer: Buffer.from(body, "utf-8"),
        contentType: `multipart/form-data; boundary=${boundary}`
    };
}

function request(options, postData = null, cookie = null, isMultipart = false) {
    return new Promise((resolve, reject) => {
        const url = new URL(options.url || options, BASE_URL);
        const reqOptions = {
            method: options.method || "GET",
            hostname: url.hostname,
            port: url.port,
            path: url.pathname + url.search,
            headers: Object.assign({}, options.headers || {})
        };

        if (cookie) {
            reqOptions.headers["Cookie"] = cookie;
        }

        let payload = postData;
        if (postData) {
            if (isMultipart && typeof postData === "object" && !(postData instanceof Buffer)) {
                const mp = makeMultipart(postData);
                payload = mp.buffer;
                reqOptions.headers["Content-Type"] = mp.contentType;
                reqOptions.headers["Content-Length"] = mp.buffer.length;
            } else if (typeof postData === "object" && !(postData instanceof Buffer)) {
                payload = new URLSearchParams(postData).toString();
                reqOptions.headers["Content-Type"] = "application/x-www-form-urlencoded";
                reqOptions.headers["Content-Length"] = Buffer.byteLength(payload);
            } else if (Buffer.isBuffer(payload)) {
                reqOptions.headers["Content-Length"] = payload.length;
            }
        }

        const start = Date.now();
        const req = http.request(reqOptions, (res) => {
            let data = "";
            res.on("data", (chunk) => data += chunk);
            res.on("end", () => {
                const duration = Date.now() - start;
                const setCookieHeader = res.headers["set-cookie"];
                let cookies = cookie || "";
                if (setCookieHeader) {
                    const newCookies = setCookieHeader.map(c => c.split(";")[0]).join("; ");
                    cookies = cookies ? `${cookies}; ${newCookies}` : newCookies;
                }
                resolve({
                    statusCode: res.statusCode,
                    headers: res.headers,
                    body: data,
                    cookies,
                    duration
                });
            });
        });

        req.on("error", reject);

        if (payload) {
            req.write(payload);
        }
        req.end();
    });
}

async function runFullStackTests() {
    console.log("==================================================================");
    console.log("🚀 STARTING COMPREHENSIVE WANDERLUST FULL-STACK TEST SUITE");
    console.log("==================================================================\n");

    console.log("Connecting Mongoose test client to database...");
    await mongoose.connect(dbUrl, { serverSelectionTimeoutMS: 15000 });
    console.log("Mongoose test client connected successfully!\n");

    const Listing = require("../models/listing.js");
    const Review = require("../models/review.js");
    const Booking = require("../models/booking.js");

    let testsPassed = 0;
    let testsFailed = 0;

    function assert(condition, message) {
        if (condition) {
            console.log(`  ✅ PASS: ${message}`);
            testsPassed++;
        } else {
            console.error(`  ❌ FAIL: ${message}`);
            testsFailed++;
        }
    }

    // ------------------------------------------------------------
    // TEST 1: Page Speed & Performance Baseline
    // ------------------------------------------------------------
    console.log("▶ TEST SUITE 1: Page Speed & Performance");
    const homepageRes = await request({ url: "/listings" });
    assert(homepageRes.statusCode === 200, `Homepage /listings responds with 200 OK`);
    assert(homepageRes.duration < 1500, `Homepage TTFB is fast (${homepageRes.duration}ms)`);
    
    // Check asset loading in boilerplate
    const hasBlockingMapboxInHead = homepageRes.body.includes('<head>') && 
        homepageRes.body.slice(homepageRes.body.indexOf('<head>'), homepageRes.body.indexOf('</head>')).includes('mapbox-gl.js');
    assert(!hasBlockingMapboxInHead, `Boilerplate <head> does NOT contain blocking 1.5MB Mapbox script`);

    const hasPreconnectFont = homepageRes.body.includes('rel="preconnect" href="https://fonts.googleapis.com"');
    assert(hasPreconnectFont, `Google Fonts use non-blocking preconnect instead of @import`);

    const hasOptimizedCards = homepageRes.body.includes('w=600');
    assert(hasOptimizedCards, `Card images utilize responsive w=600 CDN optimization`);

    // ------------------------------------------------------------
    // TEST 2: Geospatial 2dsphere API & Search
    // ------------------------------------------------------------
    console.log("\n▶ TEST SUITE 2: Geospatial & Search Functionality");
    // Warmup query
    await request({ url: "/listings/api/nearby?lat=12.2958&lng=76.6394&radius=100000" });
    const geoApiRes = await request({ url: "/listings/api/nearby?lat=12.2958&lng=76.6394&radius=100000" });
    assert(geoApiRes.statusCode === 200, `Geospatial API /listings/api/nearby responds 200 OK`);
    let geoData = {};
    try {
        geoData = JSON.parse(geoApiRes.body);
    } catch(e) {}
    assert(geoData.success === true && geoData.count > 0, `Geospatial query found ${geoData.count} stays near Mysuru/Coorg`);
    assert(parseFloat(geoData.executionTimeMs) < 60, `2dsphere indexed query executed in ultra-fast time (${geoData.executionTimeMs})`);

    const searchRes = await request({ url: "/listings?search=villa" });
    assert(searchRes.statusCode === 200 && searchRes.body.includes("Search results for"), `Keyword search for "villa" works properly`);

    // ------------------------------------------------------------
    // TEST 3: Authentication Lifecycle (User A)
    // ------------------------------------------------------------
    console.log("\n▶ TEST SUITE 3: Authentication Lifecycle (User A)");
    const userA_name = `traveler_${Date.now().toString().slice(-6)}`;
    const userA_pass = "TestPass123!";
    const signupA = await request({ method: "POST", url: "/signup" }, {
        username: userA_name,
        email: `${userA_name}@test.com`,
        password: userA_pass
    });

    assert(signupA.statusCode === 302, `User A registration redirects (302) to /listings`);
    assert(signupA.cookies.includes("connect.sid"), `Session cookie (connect.sid) issued upon registration`);

    // Verify authenticated access to /listings/new with cookie
    const newFormA = await request({ url: "/listings/new" }, null, signupA.cookies);
    assert(newFormA.statusCode === 200 && newFormA.body.includes("Add New Listing"), `User A can access /listings/new with session cookie`);

    // Verify unauthenticated access redirects to /login
    const unauthForm = await request({ url: "/listings/new" });
    assert(unauthForm.statusCode === 302 && unauthForm.headers.location === "/login", `Unauthenticated access to /listings/new correctly redirects to /login`);

    // ------------------------------------------------------------
    // TEST 4: Listing Creation & Details
    // ------------------------------------------------------------
    console.log("\n▶ TEST SUITE 4: Listing Creation & Authorization Flow");
    const testTitle = `Antigravity Automated Test Villa ${Date.now()}`;
    const createListingRes = await request({
        method: "POST",
        url: "/listings"
    }, {
        "listing[title]": testTitle,
        "listing[description]": "A luxury modern testing villa in the hills.",
        "listing[price]": "15000",
        "listing[location]": "Mysuru",
        "listing[country]": "India",
        "listing[category]": "luxury"
    }, signupA.cookies, true); // true = multipart form data for Multer!

    const errorMatch = createListingRes.body.match(/<p>([\s\S]*?)<\/p>/);
    console.log("Create listing error message:", errorMatch ? errorMatch[1].trim() : createListingRes.body);
    assert(createListingRes.statusCode === 302, `User A creates listing successfully (redirect 302)`);

    const createdListing = await Listing.findOne({ title: testTitle });
    assert(createdListing !== null, `Created listing exists in database with title "${createdListing?.title}"`);
    const listingId = createdListing._id.toString();

    // Verify show page loads and loads Mapbox on-demand
    const showRes = await request({ url: `/listings/${listingId}` });
    assert(showRes.statusCode === 200, `Show page /listings/:id renders with 200 OK`);
    assert(showRes.body.includes("mapbox-gl.js"), `Show page includes Mapbox JS on-demand`);

    // ------------------------------------------------------------
    // TEST 5: Cross-User Authorization & Security Checks (User B)
    // ------------------------------------------------------------
    console.log("\n▶ TEST SUITE 5: Cross-User Authorization Security (isOwner & isAuthor)");
    const userB_name = `hacker_${Date.now().toString().slice(-6)}`;
    const userB_pass = "HackerPass123!";
    const signupB = await request({ method: "POST", url: "/signup" }, {
        username: userB_name,
        email: `${userB_name}@test.com`,
        password: userB_pass
    });
    assert(signupB.statusCode === 302, `User B registered successfully`);

    // User B tries to edit User A's listing -> MUST BE REJECTED by isOwner (NOT CRASH!)
    const editAttemptB = await request({ url: `/listings/${listingId}/edit` }, null, signupB.cookies);
    assert(editAttemptB.statusCode === 302 && editAttemptB.headers.location === `/listings/${listingId}`, `User B cannot edit User A's listing (isOwner correctly redirected without crash)`);

    // User B adds a review to User A's listing
    const addReviewRes = await request({
        method: "POST",
        url: `/listings/${listingId}/reviews`
    }, {
        "review[rating]": "5",
        "review[comment]": "Fantastic automated test stay with stunning mountain views!"
    }, signupB.cookies);
    assert(addReviewRes.statusCode === 302, `User B can post a review on the listing`);

    const updatedListing = await Listing.findById(listingId).populate("reviews");
    assert(updatedListing.reviews.length === 1, `Review is stored in database`);
    const reviewId = updatedListing.reviews[0]._id.toString();

    // User A tries to delete User B's review -> MUST BE REJECTED by isAuthor (NOT CRASH!)
    const deleteReviewByA = await request({
        method: "POST",
        url: `/listings/${listingId}/reviews/${reviewId}?_method=DELETE`
    }, null, signupA.cookies);
    assert(deleteReviewByA.statusCode === 302 && deleteReviewByA.headers.location === `/listings/${listingId}`, `User A cannot delete User B's review (isAuthor correctly rejected without crash)`);

    // User B deletes their own review -> MUST SUCCEED
    const deleteReviewByB = await request({
        method: "POST",
        url: `/listings/${listingId}/reviews/${reviewId}?_method=DELETE`
    }, null, signupB.cookies);
    assert(deleteReviewByB.statusCode === 302, `User B successfully deletes their own review`);

    const postDeleteListing = await Listing.findById(listingId);
    assert(!postDeleteListing.reviews.includes(reviewId), `Review successfully removed from listing`);

    // ------------------------------------------------------------
    // TEST 6: Booking Engine & Concurrency Conflict Prevention
    // ------------------------------------------------------------
    console.log("\n▶ TEST SUITE 6: Booking Engine & Double-Booking Prevention");
    const bookingRes = await request({
        method: "POST",
        url: `/bookings/${listingId}`
    }, {
        "booking[checkIn]": "2026-10-01",
        "booking[checkOut]": "2026-10-05",
        "booking[guests]": "2",
        "booking[guestName]": "Traveler B",
        "booking[guestEmail]": `${userB_name}@test.com`,
        "booking[guestPhone]": "+919876543210"
    }, signupB.cookies);
    assert(bookingRes.statusCode === 302 && bookingRes.headers.location === "/bookings", `User B successfully creates booking`);

    // Attempt overlapping double booking -> MUST BE REJECTED
    const doubleBookingRes = await request({
        method: "POST",
        url: `/bookings/${listingId}`
    }, {
        "booking[checkIn]": "2026-10-03",
        "booking[checkOut]": "2026-10-07",
        "booking[guests]": "1",
        "booking[guestName]": "Traveler A",
        "booking[guestEmail]": `${userA_name}@test.com`,
        "booking[guestPhone]": "+919876543211"
    }, signupA.cookies);
    assert(doubleBookingRes.statusCode === 302 && doubleBookingRes.headers.location === `/listings/${listingId}`, `Overlapping double booking correctly prevented by concurrency check`);

    // ------------------------------------------------------------
    // CLEANUP
    // ------------------------------------------------------------
    console.log("\n▶ CLEANUP: Deleting test artifacts...");
    await Booking.deleteMany({ listing: listingId });
    await Listing.findByIdAndDelete(listingId);
    await mongoose.connection.close();
    console.log("  🧹 Test listing & bookings cleaned up.");

    console.log("\n==================================================================");
    console.log(`🏁 TEST RESULTS: ${testsPassed} PASSED, ${testsFailed} FAILED`);
    console.log("==================================================================");

    process.exit(testsFailed > 0 ? 1 : 0);
}

runFullStackTests().catch(err => {
    console.error("Test execution failed:", err);
    process.exit(1);
});
