const express = require("express");
const router = express.Router({ mergeParams: true });
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const ExpressError = require("../utils/ExpressError.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

module.exports.getSignUp =  (req, res) => {
    res.render("users/signup.ejs");
};
module.exports.postSignUp = async (req, res, next) => {
    try {
        let { username, email, password } = req.body;
        const newUser = new User({ email, username });
        const registeredUser = await User.register(newUser, password);
        req.login(registeredUser, (err) => {
            if (err) {
                return next(err);
            } else {
                req.flash("success", "Welcome to WanderLust!");
                let redirectUrl = res.locals.redirectUrl || "/listings"
                res.redirect(redirectUrl);
            }
        })
    } catch (e) {
        req.flash("error", e.message)
        res.redirect("/signup");
    }
};


module.exports.getLogIn = (req, res) => {
    res.render("users/login.ejs");
};
module.exports.postLogIn = async (req, res) => {
    req.flash("success", "Welcome back to WanderLust!");
    let redirectUrl = res.locals.redirectUrl || "/listings"
    res.redirect(redirectUrl);
};


module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        } else {
            req.flash("success", "You have been logged out Successfully..!")
            res.redirect("/listings");
        }
    })
};