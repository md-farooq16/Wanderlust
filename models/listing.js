const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./review.js");

const listingSchema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: String,
  image: {
    filename: String,
    url: String,
  },
  price: Number,
  location: String,
  country: String,
  category: {
    type: String,
    enum: [
      "trending",
      "rooms",
      "iconic cities",
      "mountains",
      "castles",
      "amazing pools",
      "camping",
      "farms",
      "arctic",
      "beachfront",
      "luxury"
    ],
    default: "trending"
  },
  reviews:[
    {
      type: Schema.Types.ObjectId,
      ref:"Review",
    },
  ],
  owner:{
    type : Schema.Types.ObjectId,
    ref: "User",
  },
  geometry:{
    type:{
      type: String,
      enum: ['Point'],
    },
    coordinates:{
      type:[Number],
    },
  }
});

// Geospatial 2dsphere index for sub-10ms location queries ($near, $geoWithin)
listingSchema.index({ geometry: "2dsphere" });

// Compound index for geospatial filtering combined with price
listingSchema.index({ geometry: "2dsphere", price: 1 });

// Single-field index for fast category filtering
listingSchema.index({ category: 1 });

// Text index for fast multi-field search
listingSchema.index({ title: "text", location: "text", country: "text" });

listingSchema.post("findOneAndDelete", async(listing) => {
  if(listing){
    await Review.deleteMany({_id:{$in: listing.reviews}})
  }
});

const Listing = mongoose.model("Listing", listingSchema);
module.exports = Listing;