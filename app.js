if (process.env.NODE_ENV !== "production") {
    require('dotenv').config();
}

const express = require("express");
const app = express();
const session = require("express-session");
const connectMongo = require("connect-mongo");
const MongoStore = connectMongo.default || connectMongo.MongoStore || connectMongo;
const flash = require("connect-flash");
const helmet = require("helmet");

const mongoose = require("mongoose");
const path = require("path");
const ExpressError = require("./utils/ExpressError.js");
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");

const passport = require("passport");
const LocalStrategy = require("passport-local");
const User = require("./models/user.js");

const listingRouter = require("./routes/listing.js");
const reviewRouter = require("./routes/review.js");
const userRouter = require("./routes/user.js");
const bookingRouter = require("./routes/booking.js");

const dbUrl = process.env.ATLASDB_URL || process.env.MONGO_URL || process.env.MONGODB_URI;

// Global connection caching for serverless environments (Vercel)
let cached = global.mongoose;
if (!cached) {
    cached = global.mongoose = { conn: null, promise: null };
}

async function connectDB() {
    if (!dbUrl && process.env.VERCEL) {
        throw new Error("ATLASDB_URL environment variable is missing on Vercel. Please add ATLASDB_URL to your Vercel Project Settings.");
    }
    const targetUrl = dbUrl || "mongodb://127.0.0.1:27017/wanderlust";

    if (cached.conn && mongoose.connection.readyState === 1) {
        return cached.conn;
    }

    if (!cached.promise) {
        const opts = {
            bufferCommands: true,
            serverSelectionTimeoutMS: 5000,
        };

        cached.promise = mongoose.connect(targetUrl, opts).then((m) => {
            console.log("Connected to MongoDB Atlas successfully!");
            return m;
        }).catch((err) => {
            console.error("MongoDB Connection Error:", err.message);
            cached.promise = null; // reset so subsequent requests can retry
            throw err;
        });
    }

    try {
        cached.conn = await cached.promise;
    } catch (e) {
        cached.promise = null;
        throw e;
    }

    return cached.conn;
}

// Trigger initial connection if URL is available or running locally
if (dbUrl || !process.env.VERCEL) {
    connectDB().catch((err) => {
        console.error("Initial DB connection failed:", err.message);
    });
}

// ==========================================================
// PRODUCTION SECURITY HEADERS (Helmet & Content Security Policy)
// ==========================================================
const scriptSrcUrls = [
    "https://cdn.jsdelivr.net",
    "https://api.mapbox.com",
    "https://cdnjs.cloudflare.com"
];
const styleSrcUrls = [
    "https://cdn.jsdelivr.net",
    "https://api.mapbox.com",
    "https://cdnjs.cloudflare.com",
    "https://fonts.googleapis.com"
];
const connectSrcUrls = [
    "https://api.mapbox.com",
    "https://*.tiles.mapbox.com",
    "https://events.mapbox.com"
];
const fontSrcUrls = [
    "https://fonts.gstatic.com",
    "https://cdnjs.cloudflare.com",
    "https://cdn.jsdelivr.net"
];

app.use(
    helmet.contentSecurityPolicy({
        directives: {
            defaultSrc: [],
            connectSrc: ["'self'", ...connectSrcUrls],
            scriptSrc: ["'unsafe-inline'", "'self'", ...scriptSrcUrls],
            styleSrc: ["'self'", "'unsafe-inline'", ...styleSrcUrls],
            workerSrc: ["'self'", "blob:"],
            childSrc: ["'self'", "blob:"],
            objectSrc: [],
            imgSrc: [
                "'self'",
                "blob:",
                "data:",
                "https://res.cloudinary.com",
                "https://images.unsplash.com",
                "https://*.s3.amazonaws.com",
                "https://*.s3.*.amazonaws.com",
                "https://api.mapbox.com"
            ],
            fontSrc: ["'self'", ...fontSrcUrls],
        },
    })
);

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "public")));

const secret = process.env.SECRET || "wanderlustsecretkey";

let store;
if (dbUrl) {
    store = MongoStore.create({
        mongoUrl: dbUrl,
        crypto: {
            secret: secret,
        },
        touchAfter: 24 * 3600,
    });

    store.on("error", (err) => {
        console.log("ERROR IN MONGO SESSION STORE", err);
    });
}

const sessionOptions = {
    secret: secret,
    resave: false,
    saveUninitialized: true,
    cookie: {
        expires: Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production" && !process.env.DISABLE_SECURE_COOKIE
    },
};

if (store) {
    sessionOptions.store = store;
}

app.use(session(sessionOptions));
app.use(flash());

app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

app.use((req, res, next) => {
    res.locals.successMsg = req.flash("success");
    res.locals.errorMsg = req.flash("error");
    res.locals.currentUser = req.user;
    next();
});

// Middleware to ensure DB connection before executing queries in routes that query DB
app.use(async (req, res, next) => {
    if (
        req.path.startsWith('/css') ||
        req.path.startsWith('/js') ||
        req.path.startsWith('/images') ||
        req.path === '/favicon.ico' ||
        (req.method === 'GET' && (req.path === '/signup' || req.path === '/login'))
    ) {
        return next();
    }

    try {
        await connectDB();
        next();
    } catch (err) {
        console.error("Database Connection Error:", err.message);
        if (!dbUrl && process.env.VERCEL) {
            return next(new ExpressError(500, "Database Configuration Missing: Please add 'ATLASDB_URL' to your Vercel Project Settings (Environment Variables) and redeploy."));
        } else {
            return next(new ExpressError(500, `Database Connection Failed: ${err.message}. Please verify your MongoDB Atlas credentials and ensure '0.0.0.0/0' (Allow access from anywhere) is enabled in MongoDB Atlas Network Access.`));
        }
    }
});

app.get("/", (req, res) => {
    res.redirect("/listings");
});

app.use("/listings", listingRouter);
app.use("/listings/:id/reviews", reviewRouter);
app.use("/bookings", bookingRouter);
app.use("/", userRouter);

app.get("/privacy", (req, res) => {
    res.render("pages/privacy.ejs");
});

app.get("/terms", (req, res) => {
    res.render("pages/terms.ejs");
});

app.all(/.*/, (req, res, next) => {
    next(new ExpressError(404, "Page not Found"));
});

app.use((err, req, res, next) => {
    let { statusCode = 500, message = "Something went wrong!" } = err;
    res.status(statusCode).render("error.ejs", { message });
});

if (process.env.NODE_ENV !== "production" || !process.env.VERCEL) {
    const PORT = process.env.PORT || 8080;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}..!`);
    });
}

module.exports = app;
