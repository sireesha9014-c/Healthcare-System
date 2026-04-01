const router = require("express").Router();
const Patient = require("../models/Patient");

router.post("/", async (req, res) => {
  const data = await Patient.create(req.body);
  res.json(data);
});

router.get("/", async (req, res) => {
  const data = await Patient.find();
  res.json(data);
});

module.exports = router;