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

      // Generar token JWT
      const token = jwt.sign(
        { id: user.id, username: user.username },
        SECRET_KEY,
        { expiresIn: "2h" } // expira en 2 horas
      );

      // Login exitoso
      res.json({
        token,
        success: true,
        message: "Login correcto testing user en loginAPI",
        userId: user.id,
        username: user.username,
        email: user.email,
      });
    });
  });
});

module.exports = router;
