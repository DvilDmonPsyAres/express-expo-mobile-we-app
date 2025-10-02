// routes/news.js
const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  console.log("newsApis connected");
  const sql = "SELECT * FROM news ORDER BY post_date DESC";
  db.all(sql, [], (err, rows) => {
    if (err) return res.status(500).json({ error: "Error en DB" });
    res.json(rows);
  });
});

module.exports = router;
