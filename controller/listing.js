const Listing = require("../models/listing.js");
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN
const geocodingClient = mbxGeocoding({ accessToken: mapToken });


const initData = require("../init/data.js");
const User = require("../models/user.js");

async function ensureSeeded() {
    try {
        const count = await Listing.countDocuments();
        if (count === 0) {
            console.log("No listings found. Initializing seed data...");
            let defaultUser = await User.findOne({ username: "admin" });
            if (!defaultUser) {
                const newUser = new User({ email: "admin@wanderlust.com", username: "admin" });
                defaultUser = await User.register(newUser, "admin123");
            }
            const listingsToInsert = initData.data.map(obj => ({
                ...obj,
                owner: defaultUser._id
            }));
            await Listing.insertMany(listingsToInsert);
            console.log("Successfully auto-seeded " + listingsToInsert.length + " listings!");
        }
    } catch (e) {
        console.error("Error auto-seeding database:", e.message);
    }
}

module.exports.index = async (req, res) => {
    // Automatically seed if the database is empty (e.g. fresh production deployment)
    const count = await Listing.countDocuments();
    if (count === 0) {
        await ensureSeeded();
    }

    let { category, search } = req.query;
    let filter = {};

    if (category && category.toLowerCase() !== "all") {
        filter.category = category.toLowerCase();
    }

    if (search && search.trim() !== "") {
        const query = search.trim();
        filter.$or = [
            { title: { $regex: query, $options: "i" } },
            { location: { $regex: query, $options: "i" } },
            { country: { $regex: query, $options: "i" } },
            { category: { $regex: query, $options: "i" } }
        ];
    }

    const allListings = await Listing.find(filter);
    res.render("listings/index.ejs", { allListings, activeCategory: category || "all", searchQuery: search || "" });
};

module.exports.seedDb = async (req, res) => {
    await ensureSeeded();
    req.flash("success", "Sample listings have been seeded successfully!");
    res.redirect("/listings");
};

module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id).populate({
        path: "reviews", populate: {
            path: "author",
        }
    }).populate("owner");
    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs", { listing });
};

module.exports.createListing = async (req, res, next) => {
    let geometry = {
        type: "Point",
        coordinates: [77.2090, 28.6139] // Default fallback coordinates
    };

    if (process.env.MAP_TOKEN && req.body.listing.location) {
        try {
            let response = await geocodingClient.forwardGeocode({
                query: `${req.body.listing.location}, ${req.body.listing.country || ""}`,
                limit: 1,
            }).send();
            if (response.body.features && response.body.features.length > 0) {
                geometry = response.body.features[0].geometry;
            }
        } catch (err) {
            console.log("Geocoding service error, using fallback coordinates:", err.message);
        }
    }
        
    const newListing = new Listing(req.body.listing);
    
    let url = req.file ? req.file.path : "https://images.unsplash.com/photo-1571896349842-33c89424de2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=60";
    let filename = req.file ? req.file.filename : "defaultlistingimage";
    newListing.image = { url, filename };
    newListing.owner = req.user._id;
    newListing.geometry = geometry;
    
    await newListing.save();
    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};

module.exports.editListing = async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    if (!listing) {
        req.flash("error", "Unavailable listing request..!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250,h_250")
    res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing });

    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename }
        await listing.save();
    }


    req.flash("success", "Update successful..!");
    return res.redirect(`/listings/${id}`);
};

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params;
    await Listing.findByIdAndDelete(id);
    req.flash("success", "Succesful deletion..!");
    res.redirect("/listings",);
};