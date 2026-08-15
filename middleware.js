const Listing = require("./models/listing");
const Review = require("./models/review.js")
const ExpressError = require("./utils/ExpressError.js"); 
const { listingSchema, reviewSchema } = require("./schema.js"); 

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to WanderLust!");
        return res.redirect("/login");
    }
    next();
}

module.exports.saveRedirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl;
    }
    next(); 
}

module.exports.isOwner = async (req, res, next) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }
    
    const ownerId = listing.owner ? String(listing.owner._id || listing.owner) : null;
    const currentUserId = res.locals.currentUser ? String(res.locals.currentUser._id) : null;

    if (res.locals.currentUser && ownerId !== currentUserId) {
        req.flash("error", "You don't have permission to edit this listing!");
        return res.redirect(`/listings/${id}`); 
    }
    next();
}

module.exports.validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.validateReviews = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(",");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

module.exports.isAuthor = async (req, res, next) => {
    let { id, reviewId } = req.params;
    let review = await Review.findById(reviewId);
    if (!review) {
        req.flash("error", "Review does not exist!");
        return res.redirect(`/listings/${id}`);
    }
    
    const authorId = review.author ? String(review.author._id || review.author) : null;
    const currentUserId = res.locals.currentUser ? String(res.locals.currentUser._id) : null;

    if (res.locals.currentUser && authorId !== currentUserId) {
        req.flash("error", "You don't have permission to delete this review!");
        return res.redirect(`/listings/${id}`); 
    }
    next();
};