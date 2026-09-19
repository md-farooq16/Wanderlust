const express = require("express");
const router = express.Router({ mergeParams: true });
const { reviewSchema } = require("../schema.js");
const wrapAsync = require("../utils/wrapAsync.js");
const Review = require("../models/review.js");
const ExpressError = require("../utils/ExpressError.js");
const User = require("../models/user.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");

module.exports.getSignUp = (req, res) => {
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
                req.flash("success", "Welcome to Wanderlust!");
                let redirectUrl = res.locals.redirectUrl || "/listings";
                if (redirectUrl === "/login" || redirectUrl === "/signup") {
                    redirectUrl = "/listings";
                }
                delete req.session.redirectUrl;
                // Force session persistence before redirecting to prevent serverless race condition
                req.session.save((saveErr) => {
                    if (saveErr) console.warn("Session save notice:", saveErr.message);
                    res.redirect(redirectUrl);
                });
            }
        });
    } catch (e) {
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.getLogIn = (req, res) => {
    res.render("users/login.ejs");
};

module.exports.postLogIn = async (req, res) => {
    req.flash("success", "Welcome back to Wanderlust!");
    let redirectUrl = res.locals.redirectUrl || "/listings";
    if (redirectUrl === "/login" || redirectUrl === "/signup") {
        redirectUrl = "/listings";
    }
    delete req.session.redirectUrl;
    // Force session persistence before redirecting to prevent serverless race condition
    req.session.save((saveErr) => {
        if (saveErr) console.warn("Session save notice:", saveErr.message);
        res.redirect(redirectUrl);
    });
};


module.exports.logout = (req, res, next) => {
    req.logout((err) => {
        if (err) {
            return next(err);
        } else {
            req.flash("success", "You have been logged out successfully!");
            req.session.save((saveErr) => {
                if (saveErr) console.warn("Session save notice:", saveErr.message);
                res.redirect("/listings");
            });
        }
    });
};