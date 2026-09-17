const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn, validateBooking } = require("../middleware.js");
const bookingController = require("../controller/booking.js");

// List all bookings of currently logged in user
router.get("/", isLoggedIn, wrapAsync(bookingController.index));

// Create booking for listing :id with centralized Joi schema validation middleware
router.post("/:id", isLoggedIn, validateBooking, wrapAsync(bookingController.createBooking));

// Cancel booking
router.post("/cancel/:id", isLoggedIn, wrapAsync(bookingController.cancelBooking));

module.exports = router;
