const express = require("express");
const path = require("path");
const { verifyToken } = require("../middleware/auth");
const bcrypt = require("bcrypt");
const router = express.Router();

const db = require("../db");
const cors = require("cors");

//Middleware
router.use(cors());

router.use(express.json());
//router.use(express.static("../templates"));

router.use(express.static(path.join(__dirname, "../templates")));

router.use(express.urlencoded({ extended: true }));

const jwt = require("jsonwebtoken");
const SECRET_KEY = process.env.JWT_SECRET;

// Ruta de homepage
router.get("/", verifyToken, (req, res) => {
  console.log("get homepage router: ", req.username);
  res.sendFile(path.join(__dirname, "../templates", "homepage.html"));
});

module.exports = router;
