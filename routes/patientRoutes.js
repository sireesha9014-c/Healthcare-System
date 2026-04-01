const express = require("express");
const router = express.Router();
const Patient = require("../models/Patient");

// ➕ ADD
router.post("/", async (req, res) => {
    const patient = new Patient(req.body);
    await patient.save();
    res.json(patient);
});

// 📄 GET
router.get("/", async (req, res) => {
    const patients = await Patient.find();
    res.json(patients);
});

// ✏️ UPDATE
router.put("/:id", async (req, res) => {
    const updated = await Patient.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(updated);
});

// ❌ DELETE
router.delete("/:id", async (req, res) => {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

module.exports = router;