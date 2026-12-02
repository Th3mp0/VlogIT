const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const protect = require("../middleware/authMiddleware");

const router = express.Router();

// Funcție ajutătoare pentru generarea token-ului JWT
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// POST /api/auth/register - Înregistrare utilizator nou
router.post("/register", async (req, res) => {
  try {
    const { nume, email, telefon, password } = req.body;

    if (!nume || !email || !telefon || !password) {
      return res.status(400).json({ message: "Toate câmpurile sunt obligatorii." });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: "Există deja un cont cu acest e-mail." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      nume,
      email,
      telefon,
      password: hashedPassword,
    });

    res.status(201).json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        nume: user.nume,
        email: user.email,
        telefon: user.telefon,
        subscribers: user.subscribers,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Eroare la înregistrare.", error: error.message });
  }
});

// POST /api/auth/login - Autentificare utilizator
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email: email?.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Email sau parolă incorectă." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Email sau parolă incorectă." });
    }

    res.json({
      token: generateToken(user._id),
      user: {
        id: user._id,
        nume: user.nume,
        email: user.email,
        telefon: user.telefon,
        subscribers: user.subscribers,
      },
    });
  } catch (error) {
    res.status(500).json({ message: "Eroare la autentificare.", error: error.message });
  }
});

// GET /api/auth/me - Datele utilizatorului logat (rută protejată)
router.get("/me", protect, async (req, res) => {
  res.json({
    id: req.user._id,
    nume: req.user.nume,
    email: req.user.email,
    telefon: req.user.telefon,
    subscribers: req.user.subscribers,
  });
});

// PUT /api/auth/profile - Actualizare nume profil (rută protejată)
router.put("/profile", protect, async (req, res) => {
  try {
    const { nume, telefon } = req.body;

    if (nume) req.user.nume = nume.trim();
    if (telefon) req.user.telefon = telefon.trim();

    const updatedUser = await req.user.save();

    res.json({
      id: updatedUser._id,
      nume: updatedUser.nume,
      email: updatedUser.email,
      telefon: updatedUser.telefon,
      subscribers: updatedUser.subscribers,
    });
  } catch (error) {
    res.status(500).json({ message: "Eroare la actualizarea profilului.", error: error.message });
  }
});

// POST /api/auth/forgot-password - Verificare e-mail pentru resetare parolă
router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "Nu există niciun cont asociat acestui e-mail." });
    }

    res.json({ message: `Un link de resetare a parolei a fost trimis către ${user.email}.` });
  } catch (error) {
    res.status(500).json({ message: "Eroare la procesarea cererii.", error: error.message });
  }
});

module.exports = router;