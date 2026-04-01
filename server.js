const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/healthcare")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// MODELS
const User = mongoose.model("User", {
    name: String,
    email: String,
    password: String
});

const Patient = mongoose.model("Patient", {
    name: String,
    age: Number,
    history: String
});

const Appointment = mongoose.model("Appointment", {
    patientName: String,
    doctorName: String,
    date: String,
    time: String
});

const Bill = mongoose.model("Bill", {
    patient: String,
    amount: Number
});

// AUTH
app.post("/auth/signup", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.json({ message: "Signup success" });
});

app.post("/auth/login", async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (user && user.password === password) {
        res.json(user);
    } else {
        res.status(400).json({ message: "Invalid" });
    }
});

// Forgot Password
app.post("/auth/forgot", async (req, res) => {
    const { email, newPassword } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    user.password = newPassword;
    await user.save();

    res.json({ message: "Password updated" });
});

// PATIENTS
app.get("/patients", async (req, res) => {
    res.json(await Patient.find());
});

app.post("/patients", async (req, res) => {
    const p = new Patient(req.body);
    await p.save();
    res.json(p);
});

app.delete("/patients/:id", async (req, res) => {
    await Patient.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

app.put("/patients/:id", async (req, res) => {
    await Patient.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Updated" });
});

// APPOINTMENTS
app.get("/appointments", async (req, res) => {
    res.json(await Appointment.find());
});

app.post("/appointments", async (req, res) => {
    const a = new Appointment(req.body);
    await a.save();
    res.json(a);
});

// BILLING
app.get("/bills", async (req, res) => {
    res.json(await Bill.find());
});

app.post("/bills", async (req, res) => {
    const b = new Bill(req.body);
    await b.save();
    res.json(b);
});

app.delete("/bills/:id", async (req, res) => {
    await Bill.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
});

// START
app.listen(5000, () => {
    console.log("Server running on port 5000");
});