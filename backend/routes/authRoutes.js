/* Asta nu mai e prietenos

                  .--.
                 /.''.\
                 ||   \_)
          /^\    '.'--,
        .'_|_'.    `()
       <   |   >    ||
        \_____/     ||
        {/a a\}     ||
       {/-.^.-\}   (_|
      .'{  `  }'-._/|;\
     /  {     }  /; || |
    /`'-{     }-';  || |
   ; `'=|{   }|=' _/|| |
   |   \| |~| |  |/ || |
   |\   \ | | |  ;  || |
   | \   ||=| |=<\  || |
   | /\_/\| | |  \`-||_/
   '-| `;'| | |  |  ||
     |  | | | |  |  ||
     |  |+| |+|  |  ||
     |  """ """  |  ||
     |_ _ _ _ _ _|  ||
     |,;,;,;,;,;,|  ||
     `|||||||||||`  ||
      |||||||||||   ||
      `"""""""""`   ""
 Mi-am adus aminte de ASCII Art asa ca nu mai stau sa scriu, doar las direct starea mea aici

 PLS nu raportati la Obregia, ca poate nu-mi dau patu de la geam
*/


const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const express = require("express");
const protect = require("../middleware/authMiddleware");
const User = require("../models/User");

const router = express.Router();

router.get("/me", protect, async (req, res) => {
  res.json({
    id: req.user._id,
    nume: req.user.nume,
    email: req.user.email,
    telefon: req.user.telefon,
    subscribers: req.user.subscribers,
  });
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    if (!user) {
      return res.status(401).json({ message: "Email sau parola incorecta." });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Email sau parola incorecta." });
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

router.put("/profile", protect, async (req, res) => {
  try {
    const { nume, telefon } = req.body;

    if (telefon) req.user.telefon = telefon.trim();
    if (nume) req.user.nume = nume.trim();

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

router.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email: email?.toLowerCase() });

    if (!user) {
      return res.status(404).json({ message: "Nu exista niciun cont asociat acestui e-mail." });
    }

    res.json({ message: `Un link de resetare a parolei a fost trimis catre ${user.email}.` });
  } catch (error) {
    res.status(500).json({ message: "Eroare la procesarea cererii.", error: error.message });
  }
});

router.post("/register", async (req, res) => {
  try {
    const { nume, email, telefon, password } = req.body;

    if (!nume || !email || !telefon || !password) {
      return res.status(400).json({ message: "Toate campurile sunt obligatorii." });
    }

    const userExists = await User.findOne({ email: email.toLowerCase() });
    if (userExists) {
      return res.status(400).json({ message: "Exista deja un cont cu acest e-mail." });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      email,
      nume,
      password: hashedPassword,
      telefon,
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
    res.status(500).json({ message: "Eroare la inregistrare.", error: error.message });
  }
});

function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

module.exports = router;