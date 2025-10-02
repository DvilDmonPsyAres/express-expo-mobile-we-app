const express = require("express");
const path = require("path");
const bcrypt = require("bcrypt");
const router = express.Router();
const db = require("../db");
const validateInput = require("../funcs/validateInput");
const cors = require("cors");

//Middleware
router.use(cors()); //permite solciitudes de cualquier origen
router.use(express.json());
router.use(express.urlencoded({ extended: true }));

router.post("/", (req, res) => {
  console.log("testing  security");
  const { username, email, password, confirmPassword } = req.body;

  const error = validateInput(username, email, password, confirmPassword);

  if (error) {
    // Respuesta en caso de error
    return res.status(400).json({ error });
  }

  //lógica de guardado en la base de datos
  // Hashear la contraseña
  bcrypt.hash(password, 10, (err, hashedPassword) => {
    if (err) throw err;

    // Guardar en la base de datos
    const sql = `INSERT INTO users (username, email, password) VALUES (?, ?, ?)`;
    db.run(sql, [username, email, hashedPassword], function (err) {
      if (err) {
        console.error("Error SQL:", err.message);

        if (err.code === "SQLITE_CONSTRAINT") {
          if (err.message.includes("users.username")) {
            return res.status(400).json({
              success: false,
              message: "El nombre de usuario ya está uso",
            });
          }
          if (err.message.includes("users.email")) {
            return res.status(400).json({
              success: false,
              message: "El correo ya está registrado",
            });
          }
        }
        return res
          .status(500)
          .json({ success: false, message: "Error en la base de datos" });
      }

      console.log("Usuario registrado con id:", this.lastID);
      // Respuesta de éxito
      res.json({
        success: true,
        message: `Usuario ${username} registrado con éxito`,
        userId: this.lastID,
      });
    });
  });
});

module.exports = router;
