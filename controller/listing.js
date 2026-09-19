const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });
const { deleteFromCloud } = require("../cloudConfig.js");

const initData = require("../init/data.js");
const User = require("../models/user.js");

async function ensureSeeded() {
    try {
        const count = await Listing.countDocuments();
        if (count === 0) {
            console.log("No listings found. Initializing seed data...");
            let defaultUser = await User.findOne({ username: "admin" });
            if (!defaultUser) {
                const newUser = new User({ email: "admin@wanderlust.com", username: "admin" });
                defaultUser = await User.register(newUser, "admin123");
            }
            const listingsToInsert = initData.data.map(obj => ({
                ...obj,
                owner: defaultUser._id
            }));
            await Listing.insertMany(listingsToInsert);
            console.log("Successfully auto-seeded " + listingsToInsert.length + " listings!");
        }
    } catch (e) {
        console.error("Error auto-seeding database:", e.message);
    }
}

function getDistanceKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return Math.round(R * c);
}

/**
 * ==========================================================
 * LISTING CONTROLLER: Scalable Geospatial & Media Architecture
 * ==========================================================
 */

let isSeededChecked = false;

module.exports.index = async (req, res) => {
    // Check seed count once on process startup rather than on every request
    if (!isSeededChecked) {
        try {
            const count = await Listing.countDocuments();
            if (count < 40) {
                await ensureSeeded();
            }
            isSeededChecked = true;
        } catch (err) {
            console.warn("Seed count check failed:", err.message);
        }
    }

    let { category, search, lat, lng, distance, radius } = req.query;
    let filter = {};

    let isGeoSearch = false;
    let isFallbackGlobal = false;
    const parsedLat = parseFloat(lat);
    const parsedLng = parseFloat(lng);

    if (!isNaN(parsedLat) && !isNaN(parsedLng)) {
        isGeoSearch = true;
        // Default search radius of 1,000,000 meters (1,000 km) for regional stays
        const radiusMeters = Number(distance || radius) || 1000000;
        filter.geometry = {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [parsedLng, parsedLat]
                },
                $maxDistance: radiusMeters
            }
        };
    }

    // 2. Category Filter
    if (category && category.toLowerCase() !== "all") {
        filter.category = category.toLowerCase();
    }

    // 3. Keyword / Text Search
    if (search && search.trim() !== "") {
        const query = search.trim();
        filter.$or = [
            { title: { $regex: query, $options: "i" } },
            { location: { $regex: query, $options: "i" } },
            { country: { $regex: query, $options: "i" } },
            { category: { $regex: query, $options: "i" } }
        ];
    }

    let allListings = await Listing.find(filter);

    // Intelligent Geospatial Fallback: If no listings within the radius,
    // find the closest available stays worldwide using $near without $maxDistance!
    if (isGeoSearch && allListings.length === 0) {
        const fallbackFilter = {};
        if (category && category.toLowerCase() !== "all") {
            fallbackFilter.category = category.toLowerCase();
        }
        if (search && search.trim() !== "") {
            const query = search.trim();
            fallbackFilter.$or = [
                { title: { $regex: query, $options: "i" } },
                { location: { $regex: query, $options: "i" } },
                { country: { $regex: query, $options: "i" } },
                { category: { $regex: query, $options: "i" } }
            ];
        }
        fallbackFilter.geometry = {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [parsedLng, parsedLat]
                }
            }
        };
        allListings = await Listing.find(fallbackFilter).limit(30);
        isFallbackGlobal = true;
    }

    // Attach computed distanceKm when geo search is active
    if (isGeoSearch && allListings.length > 0) {
        allListings = allListings.map(item => {
            const doc = item.toObject ? item.toObject() : { ...item };
            if (doc.geometry && Array.isArray(doc.geometry.coordinates) && doc.geometry.coordinates.length === 2) {
                const [itemLng, itemLat] = doc.geometry.coordinates;
                doc.distanceKm = getDistanceKm(parsedLat, parsedLng, itemLat, itemLng);
            }
            return doc;
        });
    }

    res.render("listings/index.ejs", {
        allListings,
        activeCategory: category || "all",
        searchQuery: search || "",
        geoCoords: isGeoSearch ? { lat: parsedLat, lng: parsedLng } : null,
        isFallbackGlobal,
        searchRadiusKm: Number(distance || radius) ? Math.round(Number(distance || radius) / 1000) : 1000,
        mapToken: process.env.MAP_TOKEN
    });
};


/**
 * High-Performance Geospatial JSON API Endpoint
 * Demonstrates sub-10ms indexed queries using 2dsphere
 */
module.exports.getNearbyListings = async (req, res) => {
    let { lat, lng, distance, radius, limit } = req.query;
    if (!lat || !lng) {
        return res.status(400).json({ error: "lat and lng parameters are required" });
    }

    const radiusMeters = Number(distance || radius) || 50000;
    const maxResults = Math.min(Number(limit) || 20, 100);

    const startTime = process.hrtime();
    const listings = await Listing.find({
        geometry: {
            $near: {
                $geometry: {
                    type: "Point",
                    coordinates: [parseFloat(lng), parseFloat(lat)]
                },
                $maxDistance: radiusMeters
            }
        }
    }).limit(maxResults);
    const diff = process.hrtime(startTime);
    const executionTimeMs = (diff[0] * 1000 + diff[1] / 1e6).toFixed(2);

    res.json({
        success: true,
        count: listings.length,
        executionTimeMs: `${executionTimeMs}ms`,
        sub10ms: Number(executionTimeMs) < 10,
        data: listings
    });
};

module.exports.seedDb = async (req, res) => {
    await ensureSeeded();
    req.flash("success", "Sample listings have been seeded successfully!");
    res.redirect("/listings");
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({
        path: "reviews",
        populate: {
            path: "author",
        }
    }).populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res) => {
    let geometry = {
        type: "Point",
        coordinates: [77.2090, 28.6139] // Default fallback coordinates
    };

    if (process.env.MAP_TOKEN && req.body.listing.location) {
        try {
            let response = await geocodingClient.forwardGeocode({
                query: `${req.body.listing.location}, ${req.body.listing.country || ""}`,
                limit: 1,
            }).send();
            if (response.body.features && response.body.features.length > 0) {
                geometry = response.body.features[0].geometry;
            }
        } catch (err) {
            console.log("Geocoding service error, using fallback coordinates:", err.message);
        }
    }
        
    const newListing = new Listing(req.body.listing);
    
    // Support dual cloud media pipelines: Cloudinary (path/filename) or AWS S3 (location/key)
    let url = "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60";
    let filename = "defaultlistingimage";

    if (req.file) {
        url = req.file.path || req.file.location || url;
        filename = req.file.filename || req.file.key || filename;
    }

    newListing.image = { url, filename };
    newListing.owner = req.user._id;
    newListing.geometry = geometry;
    
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Unavailable listing request..!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image ? listing.image.url : "";
    if (originalImageUrl && originalImageUrl.includes("/upload")) {
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250,h_250");
    }
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true });

    if (typeof req.file !== "undefined") {
        // Dual cloud pipeline support
        let url = req.file.path || req.file.location;
        let filename = req.file.filename || req.file.key;
        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Update successful..!");
    return res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (listing && listing.image && listing.image.filename) {
        await deleteFromCloud(listing.image.filename);
    }
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Successful deletion..!");
    res.redirect("/listings");
};