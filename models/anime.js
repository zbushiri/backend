const mongoose = require("mongoose");

/** Describes one anime saved on a user's shelf. */
const animeSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  genre: { type: String, required: true, trim: true },
  year: { type: Number, required: true, min: 1900, max: 2040 },
  description: { type: String, required: true, trim: true },
  main_image: { type: String, default: "anime-placeholder.svg" }
});

module.exports = mongoose.model("Anime", animeSchema);
