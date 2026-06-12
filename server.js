const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']); // Fixes local ISP DNS connection block

const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const path = require("path");

const Visit = require("./models/Visit");

dotenv.config();
console.log("URI =", process.env.MONGODB_URI);
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// MongoDB Connection Setup
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected Successfully! ✅"))
.catch(err => console.log("Database connection error:", err));

// 1. POST Endpoint: Save tracked info to DB
app.post("/track", async (req, res) => {
    try {
        const visit = new Visit({
            ip: req.body.ip,
            browser: req.body.browser,
            os: req.body.os,
            device: req.body.device,
            latitude: req.body.latitude,
            longitude: req.body.longitude
        });

        await visit.save();
        res.json({ success: true });
    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false });
    }
});

// 2. GET Endpoint: Fetch all logs for dashboard.html
app.get("/api/analytics", async (req, res) => {
    try {
        const logs = await Visit.find().sort({ visitedAt: -1 }); // Latest entries first
        res.json(logs);
    } catch (error) {
        console.log(error);
        res.status(500).json({ error: "Failed to fetch logs" });
    }
});

// Route mappings for layout serving stability
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/redirect.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "redirect.html"));
});

app.get("/dashboard.html", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "dashboard.html"));
});

// Serverless handling vs local mode
if (process.env.NODE_ENV !== 'production') {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });
}

module.exports = app;
