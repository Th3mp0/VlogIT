/*
        __.--'\     \.__./     /'--.__
    _.-'       '.__.'    '.__.'       '-._
  .'                                      '.
 /                                          \
|                                            |
|                                            |
 \         .---.              .---.         /
  '._    .'     '.''.    .''.'     '.    _.'
     '-./            \  /            \.-'
                      ''

      Asa ma simt cand vad ca e 3 dimineata 
*/


require("dotenv").config();
const cors = require("cors");
const mongoose = require("mongoose");
const express = require("express");

const vlogRoutes = require("./routes/vlogRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "Serverul Vlog IT functioneaza!" });
});

app.use("/api/vlogs", vlogRoutes);
app.use("/api/auth", authRoutes);

startServer();

async function startServer() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Conectat la MongoDB (vlogit)");
    app.listen(PORT, () => {
      console.log(`Serverul ruleaza pe http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("Eroare conectare MongoDB:", err.message);
  }
}