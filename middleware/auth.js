const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET;

function authMiddleware(req, res, next) {
  const authHeader = req.headers["authorization"];
  if (!authHeader) return res.status(401).json({ error: "Token requerido" });

  const token = authHeader.split(" ")[1]; // "Bearer TOKEN"
  if (!token) return res.status(401).json({ error: "Token no encontrado" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ error: "Token inválido" });
    req.user = user; // user.id y user.username disponibles
    next();
  });
}

function verifyToken(req, res, next) {
  console.log("iniciando verify token");
  const token = req.cookies.token; // esto es lo que falla si no hay cookie
  if (!token) {
    console.log("No hay token en la cookie");
    return res.redirect("/login");
  }

  jwt.verify(token, SECRET_KEY, (err, decoded) => {
    if (err) {
      console.log("Token inválido");
      return res.redirect("/login");
    }
    req.userId = decoded.id;
    req.username = decoded.username;
    /*console.log(
      "auth before next() to test middleware token:",
      token,
      "decodedid: ",
      req.userId,
      "decoded username: ",
      req.username
    );*/ console.log("antes del next en auth");
    next();
  });
}
module.exports = { authMiddleware, verifyToken };
