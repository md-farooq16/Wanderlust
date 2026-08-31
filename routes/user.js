const express = require("express");
const router = express.Router({ mergeParams: true });
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const ExpressError = require("../utils/ExpressError.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

const userController = require("../controller/user.js")

router
    .route("/signup")
    .get(userController.getSignUp)
    .post(saveRedirectUrl, wrapAsync(userController.postSignUp))

router
    .route("/login")
    .get(userController.getLogIn)
    .post(saveRedirectUrl, passport.authenticate("local",
    {
        failureRedirect: "/login",
        failureFlash: true,
    }
), userController.postLogIn )  
  
router.get("/logout", userController.logout);

module.exports = router;