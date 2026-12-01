const mongoose = require("mongoose");

const tourSchema = new mongoose.Schema({
  name: String,
  state: String,
  image: String,
  bestTime: String,
  budget: String,
  crowd: String,
  weather: String,
  description: String
});

module.exports = mongoose.model("Tour", tourSchema);