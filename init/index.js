const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main().then(() => {
        console.log("Connected to DB");
}).catch(err =>{
    console.log(err)
})

async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async ()=>{
    await Listing.deleteMany({});
    await User.deleteMany({});

    const defaultUser = new User({ email: "admin@gmail.com", username: "admin" });
    const registeredUser = await User.register(defaultUser, "admin123");

    initData.data = initData.data.map((obj)=>({ ...obj, owner: registeredUser._id }));
    await Listing.insertMany(initData.data)
    console.log("Data was Initialized");
    process.exit(0);
}
initDB();