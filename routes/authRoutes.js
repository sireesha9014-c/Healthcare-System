router.post("/signup", async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();

    res.json({ message: "Signup successful" }); // ✅ MUST

  } catch (err) {
    res.json({ message: "Error" });
  }
});