const mongoose = require("mongoose");

const visitSchema = new mongoose.Schema({
    ip: String,
    browser: String,
    os: String,
    device: String,
    latitude: String,
    longitude: String,
    visitedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model("Visit", visitSchema);