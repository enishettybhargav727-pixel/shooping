Express.js

express-session

MongoDB

connect-mongo
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
});

module.exports = mongoose.model("User", userSchema);

--------------
const express = require("express");
const mongoose = require("mongoose");
const session = require("express-session");
const MongoStore = require("connect-mongo");
const bcrypt = require("bcrypt");

const User = require("./models/User");

const app = express();

// DB Connection
mongoose.connect("mongodb://127.0.0.1:27017/authDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

// Session Setup
app.use(session({
  secret: "supersecretkey",
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({
    mongoUrl: "mongodb://127.0.0.1:27017/authDB"
  })
}));

// ---------- ROUTES ----------

// Register Page
app.get("/register", (req, res) => {
  res.render("register");
});

// Register Logic
app.post("/register", async (req, res) => {
  const { email, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);
  await User.create({ email, password: hashedPassword });

  res.redirect("/login");
});

// Login Page
app.get("/login", (req, res) => {
  res.render("login");
});

// Login Logic
app.post("/login", async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) return res.send("User not found");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.send("Wrong password");

  req.session.userId = user._id;
  res.redirect("/dashboard");
});

// Protected Route
app.get("/dashboard", (req, res) => {
  if (!req.session.userId) {
    return res.redirect("/login");
  }
  res.render("dashboard");
});

// Logout
app.get("/logout", (req, res) => {
  req.session.destroy();
  res.redirect("/login");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});


--------------------
project/
│
├── models/
│     └── User.js
│
├── views/
│     ├── login.ejs
│     ├── register.ejs
│     └── dashboard.ejs
│
└── app.js