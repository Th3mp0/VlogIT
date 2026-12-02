const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/authRoutes");
const vlogRoutes = require("./routes/vlogRoutes");

const app = express();

// Middleware-uri globale
app.use(cors());
app.use(express.json());

// Rute API
app.use("/api/auth", authRoutes);
app.use("/api/vlogs", vlogRoutes);

// Ruta de verificare server
app.get("/", (req, res) => {
  res.json({ message: "Serverul Vlog IT functioneaza!" });
});

// Conectare la MongoDB si pornire server
const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("Conectat la MongoDB (vlogit)");
    app.listen(PORT, () => {
      console.log(`Serverul ruleaza pe http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Eroare conectare MongoDB:", err.message);
  });