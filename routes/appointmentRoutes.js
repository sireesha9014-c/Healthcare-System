const express = require("express");
const router = express.Router();
const Appointment = require("../models/Appointment");

// Add
router.post("/", async (req, res) => {
    const app = new Appointment(req.body);
    await app.save();
    res.json(app);
});

// Get
router.get("/", async (req, res) => {
    const data = await Appointment.find();
    res.json(data);
});

module.exports = router;