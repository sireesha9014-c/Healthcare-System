const router = require("express").Router();
const Bill = require("../models/Bill");

router.post("/", async (req, res) => {
  const data = await Bill.create(req.body);
  res.json(data);
});

router.get("/", async (req, res) => {
  const data = await Bill.find();
  res.json(data);
});

module.exports = router;