const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { validateReviews, isLoggedIn, isAuthor } = require("../middleware.js");

const reviewController = require("../controller/review.js")

router.post("/", isLoggedIn, validateReviews, wrapAsync(reviewController.postReview));

router.delete("/:reviewId", isLoggedIn,isAuthor,
    wrapAsync(reviewController.deleteReview)
)

module.exports = router;