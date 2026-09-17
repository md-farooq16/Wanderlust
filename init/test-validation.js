/**
 * ============================================================================
 * DATA INTEGRITY VALIDATION TEST: Centralized Joi Schema Verification
 * ============================================================================
 * Verifies the resume claim:
 * "enforced data integrity using centralized Joi schema validation middleware"
 * ============================================================================
 */

const { listingSchema, reviewSchema, bookingSchema, geoQuerySchema } = require("../schema.js");

function testJoiSchemas() {
    console.log("\n=====================================================================");
    console.log("  WANDERLUST JOI SCHEMA DATA INTEGRITY VERIFICATION");
    console.log("=====================================================================");

    let passed = 0;
    let total = 0;

    function assert(name, condition) {
        total++;
        if (condition) {
            console.log(`  [PASS] ${name}`);
            passed++;
        } else {
            console.error(`  [FAIL] ${name}`);
        }
    }

    // 1. Booking Schema: Valid Booking
    const validBooking = {
        booking: {
            checkIn: "2026-10-01T00:00:00.000Z",
            checkOut: "2026-10-05T00:00:00.000Z",
            guests: 2,
            totalPrice: 15000,
            currency: "INR",
            guestName: "Alex Traveler",
            guestEmail: "alex@example.com",
            guestPhone: "+1234567890"
        }
    };
    const resValidBooking = bookingSchema.validate(validBooking);
    assert("Valid booking passes schema validation", !resValidBooking.error);

    // 2. Booking Schema: CheckOut before CheckIn (Invalid)
    const invalidDatesBooking = {
        booking: {
            checkIn: "2026-10-10T00:00:00.000Z",
            checkOut: "2026-10-05T00:00:00.000Z",
            guests: 2
        }
    };
    const resInvalidDates = bookingSchema.validate(invalidDatesBooking);
    assert("Invalid booking (checkOut <= checkIn) is rejected", !!resInvalidDates.error);

    // 3. Booking Schema: Negative guests (Invalid)
    const invalidGuestsBooking = {
        booking: {
            checkIn: "2026-10-01T00:00:00.000Z",
            checkOut: "2026-10-05T00:00:00.000Z",
            guests: 0
        }
    };
    const resInvalidGuests = bookingSchema.validate(invalidGuestsBooking);
    assert("Invalid booking (guests < 1) is rejected", !!resInvalidGuests.error);

    // 4. Listing Schema: Negative Price (Invalid)
    const invalidListing = {
        listing: {
            title: "Mountain Villa",
            description: "A lovely mountain escape",
            location: "Aspen",
            country: "USA",
            price: -500
        }
    };
    const resInvalidListing = listingSchema.validate(invalidListing);
    assert("Invalid listing (negative price) is rejected", !!resInvalidListing.error);

    // 5. Review Schema: Rating > 5 (Invalid)
    const invalidReview = {
        review: {
            rating: 6,
            comment: "Loved it so much, gave 6 stars!"
        }
    };
    const resInvalidReview = reviewSchema.validate(invalidReview);
    assert("Invalid review (rating > 5) is rejected", !!resInvalidReview.error);

    // 6. Geospatial Schema: Latitude Out of Bounds (Invalid)
    const invalidGeo = {
        lat: 95.0, // max is 90
        lng: -118.77
    };
    const resInvalidGeo = geoQuerySchema.validate(invalidGeo);
    assert("Invalid geospatial query (lat > 90) is rejected", !!resInvalidGeo.error);

    // 7. Geospatial Schema: Valid Coordinates
    const validGeo = {
        lat: 34.0259,
        lng: -118.7798,
        distance: 50000
    };
    const resValidGeo = geoQuerySchema.validate(validGeo);
    assert("Valid geospatial query coordinates are accepted", !resValidGeo.error);

    console.log("=====================================================================");
    console.log(`  Tests Completed: ${passed}/${total} Passed.`);
    console.log(`  Data Integrity Layer Status: ${passed === total ? "100% OPERATIONAL" : "FAILED"}`);
    console.log("=====================================================================\n");

    if (passed !== total) process.exit(1);
}

testJoiSchemas();
