const User = require("../models/User");
const jwt = require("jsonwebtoken");

async function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer")) {
    return res.status(401).json({ message: "Neautorizat: lipseste token-ul." });
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const currentUser = await User.findById(decoded.id).select("-password");

    if (!currentUser) {
      return res.status(401).json({ message: "Utilizator inexistent." });
    }

    req.user = currentUser;
    return next();
  } catch (error) {
    return res.status(401).json({ message: "Token invalid sau expirat." });
  }
}

module.exports = protect;

/* 
 |\/\/\/|  
 |      |  
 |      |  
 | (o)(o)  
 C      _) 
  | ,___|  
  |   /    
 /____\    
/      \

Viata e mai buna cu o vodka in mana :))

Si nu nu scriu asta cu o sticla de vodka in mana -_-
*/