const Listing = require("./models/listing");
const Review = require("./models/review.js");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema, reviewSchema, bookingSchema, geoQuerySchema } = require("./schema.js");

/**
 * ==========================================================
 * CENTRALIZED AUTHENTICATION & PERMISSION MIDDLEWARE
 * ==========================================================
 */

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be Logged-In to Wanderlust!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next();
};

module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }
    const ownerId = listing.owner?._id || listing.owner;
    if (!res.locals.currentUser || !ownerId || !ownerId.equals(res.locals.currentUser._id)) {
        req.flash("error", "You don't have access to edit!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

module.exports.isAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review) {
        req.flash("error", "Review not found!");
        return res.redirect(`/listings/${id}`);
    }
    const authorId = review.author?._id || review.author;
    if (!res.locals.currentUser || !authorId || !authorId.equals(res.locals.currentUser._id)) {
        req.flash("error", "You don't have access to delete!");
        return res.redirect(`/listings/${id}`);
    }
    next();
};

/**
 * ==========================================================
 * CENTRALIZED JOI SCHEMA VALIDATION MIDDLEWARE (Data Integrity)
 * ==========================================================
 */

// 1. Validate Listing Data Integrity
module.exports.validateListing = (req, res, next) => {
    const { error } = listingSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, `Validation Error: ${errMsg}`);
    }
    next();
};

// 2. Validate Review Data Integrity
module.exports.validateReviews = (req, res, next) => {
    const { error } = reviewSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, `Validation Error: ${errMsg}`);
    }
    next();
};

// 3. Validate Booking Data Integrity (Scalable Booking Backend)
module.exports.validateBooking = (req, res, next) => {
    const { error } = bookingSchema.validate(req.body, { abortEarly: false, stripUnknown: true });
    if (error) {
        const errMsg = error.details.map((el) => el.message).join(", ");
        req.flash("error", `Booking Error: ${errMsg}`);
        const redirectId = req.params.id || "";
        return res.redirect(redirectId ? `/listings/${redirectId}` : "/listings");
    }
    next();
};

// 4. Validate Geospatial Query Parameters (sub-10ms 2dsphere indexing)
module.exports.validateGeoQuery = (req, res, next) => {
    if (req.query.lat || req.query.lng) {
        const { error, value } = geoQuerySchema.validate(req.query, { abortEarly: false, stripUnknown: false });
        if (error) {
            const errMsg = error.details.map((el) => el.message).join(", ");
            throw new ExpressError(400, `Geospatial Query Error: ${errMsg}`);
        }
        req.validatedGeo = value;
    }
    next();
};