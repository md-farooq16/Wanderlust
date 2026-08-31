const Booking = require("../models/booking.js");
const Listing = require("../models/listing.js");

module.exports.createBooking = async (req, res) => {
    let { id } = req.params;
    let { checkIn, checkOut, guests, guestName, guestEmail, guestPhone, totalPrice, currency } = req.body.booking;

    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Listing not found!");
        return res.redirect("/listings");
    }

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);

    if (isNaN(checkInDate.getTime()) || isNaN(checkOutDate.getTime())) {
        req.flash("error", "Please provide valid check-in and check-out dates.");
        return res.redirect(`/listings/${id}`);
    }

    const diffTime = checkOutDate - checkInDate;
    const nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (nights <= 0) {
        req.flash("error", "Check-out date must be after check-in date!");
        return res.redirect(`/listings/${id}`);
    }

    const finalGuests = parseInt(guests) || 1;
    // Calculate fallback base price if totalPrice not provided or tampered
    const baseTotal = nights * listing.price;
    const finalTotal = totalPrice ? Number(totalPrice) : baseTotal;

    const newBooking = new Booking({
        listing: listing._id,
        user: req.user._id,
        checkIn: checkInDate,
        checkOut: checkOutDate,
        nights,
        guests: finalGuests,
        totalPrice: finalTotal,
        currency: currency || "INR",
        guestName: guestName || req.user.username,
        guestEmail: guestEmail || req.user.email,
        guestPhone: guestPhone || ""
    });

    await newBooking.save();
    req.flash("success", "Reservation confirmed! Your stay has been successfully booked.");
    res.redirect("/bookings");
};

module.exports.index = async (req, res) => {
    const bookings = await Booking.find({ user: req.user._id })
        .populate("listing")
        .sort({ createdAt: -1 });

    res.render("bookings/index.ejs", { bookings });
};

module.exports.cancelBooking = async (req, res) => {
    let { id } = req.params;
    const booking = await Booking.findOne({ _id: id, user: req.user._id });

    if (!booking) {
        req.flash("error", "Booking not found or not authorized!");
        return res.redirect("/bookings");
    }

    booking.status = "Cancelled";
    await booking.save();
    req.flash("success", "Reservation cancelled successfully.");
    res.redirect("/bookings");
};
