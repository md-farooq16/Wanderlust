const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const { isLoggedIn } = require("../middleware.js");
const bookingController = require("../controller/booking.js");

// List all bookings of currently logged in user
router.get("/", isLoggedIn, wrapAsync(bookingController.index));

// Create booking for listing :id
router.post("/:id", isLoggedIn, wrapAsync(bookingController.createBooking));

// Cancel booking
router.post("/cancel/:id", isLoggedIn, wrapAsync(bookingController.cancelBooking));

module.exports = router;
