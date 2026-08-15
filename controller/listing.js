const Listing = require("../models/listing.js");
const mongoose = require("mongoose");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');

function getGeocodingClient() {
    const mapToken = process.env.MAP_TOKEN || "pk.eyJ1IjoiY29kZXItZmFyb29xdWkiLCJhIjoiY21oNGQ5NXJsMDFyZjJrcXh4cDVvdXlhbSJ9.qDf1k-xYGsh-wUHYv_bS8g";
    return mbxGeocoding({ accessToken: mapToken });
}

const sampleData = require("../init/data.js");
const sampleListings = (sampleData && sampleData.data ? sampleData.data : []).map((item, index) => {
    const idSuffix = String(index + 1).padStart(4, '0');
    return {
        ...item,
        _id: item._id || `68e75e26e27f79b02990${idSuffix}`,
        owner: { username: "Mohammed Farooq", _id: "68e75e26e27f79b0299018fe" },
        reviews: []
    };
});

module.exports.index = async (req, res) => {
    try {
        if (mongoose.connection.readyState === 1) {
            const dbListings = await Listing.find({}).maxTimeMS(2000);
            if (dbListings && dbListings.length > 0) {
                return res.render("listings/index.ejs", { allListings: dbListings });
            }
        }
        return res.render("listings/index.ejs", { allListings: sampleListings });
    } catch (err) {
        console.error("Listing fetch error:", err);
        return res.render("listings/index.ejs", { allListings: sampleListings });
    }
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    let listing = null;

    if (mongoose.connection.readyState === 1) {
        try {
            listing = await Listing.findById(id).populate({
                path: "reviews", populate: {
                    path: "author",
                }
            }).populate("owner").maxTimeMS(2000);
        } catch (e) {
            console.error("DB lookup error:", e.message);
        }
    }

    if (!listing) {
        const found = sampleListings.find(l => String(l._id) === String(id) || l.title === id);
        if (found) {
            listing = found;
        } else if (sampleListings.length > 0) {
            listing = sampleListings[0];
        }
    }

    if (!listing) {
        req.flash("error", "Unavailable listing request..!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
    let response = null;
    try {
        const geocodingClient = getGeocodingClient();
        response = await geocodingClient.forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        }).send();
    } catch (err) {
        console.error("Geocoding service error:", err);
    }

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        newListing.image = { url, filename };
    }

    if (response && response.body && response.body.features && response.body.features.length > 0) {
        newListing.geometry = response.body.features[0].geometry;
    } else {
        newListing.geometry = { type: "Point", coordinates: [77.2090, 28.6139] };
    }

    await newListing.save();
    req.flash("success", "New Listing Created..!");
    res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    let listing = null;

    if (mongoose.connection.readyState === 1) {
        try {
            listing = await Listing.findById(id).maxTimeMS(2000);
        } catch (e) {
            console.error("DB lookup error:", e.message);
        }
    }

    if (!listing) {
        const found = sampleListings.find(l => String(l._id) === String(id) || l.title === id);
        if (found) {
            listing = found;
        }
    }

    if (!listing) {
        req.flash("error", "Unavailable listing request..!");
        return res.redirect("/listings");
    }

    let originalImageUrl = listing.image ? listing.image.url : "";
    if (originalImageUrl) {
        originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250,h_250");
    }
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();
    }

    req.flash("success", "Update successful..!");
    return res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Succesful deletion..!");
    res.redirect("/listings");
};