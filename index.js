const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const UserModel = require("./models/Users");
const dotenv = require("dotenv");

dotenv.config();

const app = express();

// Middleware
app.use(
  cors({
    origin: process.env.FRONTENDED_URI || "*",
    methods: "GET,POST,PUT,DELETE",
    allowedHeaders: "Content-Type",
    credentials: true,
  })
);

app.use(express.json());

// MongoDB Connection
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ MongoDB Connected Successfully!");
  } catch (error) {
    console.error("❌ MongoDB Connection Error:", error.message);
    process.exit(1);
  }
}

// Call DB connection
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("🚀 Server is running successfully on Render and connected to MongoDB Atlas!");
});

// Get all users
app.get("/users", (req, res) => {
  UserModel.find({})
    .then((users) => res.json(users))
    .catch((err) => res.json(err));
});

// Get single user
app.get("/getUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findById(id)
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});

// Update user
app.put("/updateUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndUpdate(
    id,
    {
      name: req.body.name,
      email: req.body.email,
      age: req.body.age,
    },
    { new: true }
  )
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});

// Delete user
app.delete("/deleteUser/:id", (req, res) => {
  const id = req.params.id;

  UserModel.findByIdAndDelete(id)
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});

// Create user
app.post("/createUser", (req, res) => {
  UserModel.create(req.body)
    .then((user) => res.json(user))
    .catch((err) => res.json(err));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server Running ON Port ${PORT}`);
});