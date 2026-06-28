const express = require("express");
const router = express.Router();
const User = require("../models/user");

// SIGNUP
router.post("/", async (req, res) => {
  console.log("Signup API called");
  console.log(req.body);
  try {
    const {
      firstName,
      lastName,
      email,
      mobileNumber,
      password,
      confirmPassword,
      gender,
      dob,
    } = req.body;

    if (
      !firstName ||
      !lastName ||
      !email ||
      !mobileNumber ||
      !password ||
      !confirmPassword ||
      !gender ||
      !dob
    ) {
      return res.status(400).send("All fields are required");
    }

    if (password !== confirmPassword) {
      return res.status(400).send("Passwords do not match");
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).send("Email already exists");
    }

    const existingMobile = await User.findOne({ mobileNumber });
    if (existingMobile) {
      return res.status(400).send("Mobile number already exists");
    }

    const user = new User({
      firstName,
      lastName,
      email,
      mobileNumber,
      password,
      gender,
      dob,
    });

    await user.save();

   res.status(200).json({
  message: "Signup successful",
  user,
});
  } catch (err) {
    res.status(500).send(err.message);
  }
});

// LOGIN
// LOGIN
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send("Email and password required");
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).send("User not found");
    }

    if (user.password !== password) {
      return res.status(401).send("Invalid password");
    }

    res.status(200).json({
      message: "Login successful",
      user,
    });

  } catch (err) {
    res.status(500).send(err.message);
  }
});
// UPDATE USER PROFILE
router.put("/:id", async (req, res) => {
  try {
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      {
        firstName: req.body.firstName,
        lastName: req.body.lastName,
        email: req.body.email,
        mobileNumber: req.body.mobileNumber,
        gender: req.body.gender,
        dob: req.body.dob,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).send("User not found");
    }

    res.status(200).json(updatedUser);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
// GET USER PROFILE
router.get("/:id", async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).send("User not found");
    }

    res.status(200).json(user);
  } catch (err) {
    res.status(500).send(err.message);
  }
});
module.exports = router;