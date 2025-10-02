// api/diaryApi.js
const express = require("express");
const router = express.Router();
const db = require("../db");
//cast token and middleware
const { authMiddleware, verifyToken } = require("../middleware/auth");

// Crear entrada
router.get("/", authMiddleware, (req, res) => {
  console.log("📌 GET /apiDiary con userId:", req.user);
  const userId = req.user.id;
  console.log("testing token get diaryapi", userId);
  const sql = "SELECT * FROM diary WHERE user_id = ? ORDER BY created_at DESC";
  db.all(sql, [userId], (err, rows) => {
    if (err) {
      console.error("Error DB:", err.message);
      return res.status(500).json({ error: "Error DB" });
    }
    console.log("📌 Resultados de DB:", rows);
    res.json(rows);
  });
});

router.post("/", authMiddleware, (req, res) => {
  const { title, content } = req.body;
  const userId = req.user.id;
  const sql = `
    INSERT INTO diary (user_id, diary_post_title, content, created_at) 
    VALUES (?, ?, ?, datetime('now'))
  `;
  db.run(sql, [userId, title, content], function (err) {
    if (err) {
      console.error("Error insertando diary:", err.message);
      return res.status(500).json({ error: "Error DB" });
    }
    res.json({ success: true, id: this.lastID });
  });
});

// Eliminar entrada
router.delete("/:id", authMiddleware, (req, res) => {
  const sql = "DELETE FROM diary WHERE diary_id = ? AND user_id = ?";
  db.run(sql, [req.params.id, req.user.id], function (err) {
    if (err) return res.status(500).json({ error: "Error DB" });
    if (this.changes === 0) {
      return res.status(404).json({ error: "Entrada no encontrada" });
    }
    res.json({ success: true, deletedId: req.params.id });
  });
});

/*
// Actualizar entrada
router.put("/:id", auth, (req, res) => {
  const { title, content } = req.body;
  const sql = `
    UPDATE diary SET diary_post_title = ?, content = ? 
    WHERE diary_id = ? AND user_id = ?
  `;
  db.run(sql, [title, content, req.params.id, req.user.id], function (err) {
    if (err) return res.status(500).json({ error: "Error DB" });
    if (this.changes === 0) {
      return res.status(404).json({ error: "Entrada no encontrada" });
    }
    res.json({ success: true, updatedId: req.params.id });
  });
});
*/
module.exports = router;
