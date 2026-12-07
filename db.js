require("dotenv").config();
const mongoose = require("mongoose");

/** Connects the API to the MongoDB database in MONGO_URI. */
const connectDatabase = async () => {
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is missing.");
  }

  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to MongoDB");
};

module.exports = connectDatabase;
