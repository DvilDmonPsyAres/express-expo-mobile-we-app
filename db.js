const sqlite3 = require("sqlite3").verbose();
// set database file
const DATA_SOURCE = "app.db";
// read and assign variable name to database
const db = new sqlite3.Database(DATA_SOURCE, sqlite3.OPEN_READWRITE, (err) => {
  if (err) {
    console.error("Error opening database:", err.message);
  } else {
    console.log("connected to sqlite database router:", DATA_SOURCE);
  }
});

module.exports = db;
