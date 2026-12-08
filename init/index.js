
const mongoose = require("mongoose");
const Listing = require("../models/listing.js");
const initData = require("./data.js");

async function initDB() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/airbnb");
        console.log("Connected to MongoDB");

        await Listing.deleteMany({});
        await Listing.insertMany(initData.data);

        console.log("Sample listings added successfully!");

    } catch (err) {
        console.log(err);
    } finally {
        await mongoose.connection.close();
    }
}

initDB();
