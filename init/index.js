if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const dns = require("dns");
try {
    dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch (e) {
    // Ignore
}

const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const dbUrl = process.env.ATLASDB_URL || process.env.MONGO_URL || process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/wanderlust";

async function main() {
    await mongoose.connect(dbUrl);
    console.log("Connected to DB successfully");
}

const initDB = async () => {
    try {
        await main();

        await Listing.deleteMany({});
        await User.deleteMany({});

        const defaultUser = new User({ email: "admin@gmail.com", username: "admin" });
        const registeredUser = await User.register(defaultUser, "admin123");

        initData.data = initData.data.map((obj) => ({ ...obj, owner: registeredUser._id }));
        await Listing.insertMany(initData.data);
        console.log("Data was Initialized successfully");
        process.exit(0);
    } catch (err) {
        console.error("Failed to initialize database:", err);
        process.exit(1);
    }
};

initDB();