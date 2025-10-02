const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const router = express.Router();
const db = require("../db");
const cors = require("cors");

//Middleware
router.use(cors());

router.use(express.json());
router.use(express.static("../templates"));
router.use(express.urlencoded({ extended: true }));

const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET;

// Ruta de login
router.get("/", (req, res) => {
  console.log("get login");
  res.sendFile(path.join(__dirname, "../templates", "login.html"));
});

router.post("/", (req, res) => {
  const { username, password } = req.body;
  console.log("post login");
  // Validación simple
  if (!username || !password) {
    return res.status(400).json({ success: false, message: "Faltan datos" });
  }

  // Buscar usuario en la DB
  const sql = `SELECT * FROM users WHERE username = ?`;
  db.get(sql, [username], (err, user) => {
    if (err) {
      console.error("Error DB:", err.message);
      return res.status(500).json({ success: false, message: "Error en DB" });
    }

    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "Usuario no encontrado" });
    }

    // Comparar contraseña ingresada con hash guardado
    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.error("Error bcrypt:", err);
        return res
          .status(500)
          .json({ success: false, message: "Error interno" });
      }

      if (!isMatch) {
        return res
          .status(401)
          .json({ success: false, message: "Contraseña incorrecta" });
      }

      // generar token
      const token = jwt.sign(
        { id: user.id, username: user.username },
        SECRET_KEY,
        {
          expiresIn: "2h",
        }
      );
      // Login exitoso
      res.cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production", // solo HTTPS en prod
        sameSite: "Strict", // evita CSRF basico
        maxAge: 60 * 60 * 1000, // 1 hora
      });
      console.log("antes de redirect homepage en login.js");
      res.redirect("/homepage");
    });
  });
});

module.exports = router;
