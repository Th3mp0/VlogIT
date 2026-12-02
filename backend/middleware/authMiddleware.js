const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      // Extrage token-ul din header-ul "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // Verifică validitatea token-ului folosind cheia secretă din .env
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Atașează datele utilizatorului pe req.user (fără parolă)
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(401).json({ message: "Utilizator inexistent." });
      }

      return next();
    } catch (error) {
      return res.status(401).json({ message: "Token invalid sau expirat." });
    }
  }

  return res.status(401).json({ message: "Neautorizat: lipsește token-ul." });
};

module.exports = protect;