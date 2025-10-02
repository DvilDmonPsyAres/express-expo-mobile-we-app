const express = require("express");
const path = require("path");
const app = express();
// leer variables de entorno
require("dotenv").config();
//const bcrypt = require("bcrypt");
const cors = require("cors");
const cookieParser = require("cookie-parser");

app.use(cors());
app.use(cookieParser());
app.use(express.json());
app.use(express.static("templates"));

app.use(express.urlencoded({ extended: true }));

// Enable trust proxy if your server is behind a reverse proxy
//app.set('trust proxy', true);

app.use((req, res, next) => {
  if (req.method === "POST") {
    console.log("Body testing from app.js server: ", req.body);
  } /*
  const clientData = {
    ip: req.ip, // IP pública
    userAgent: req.headers["user-agent"],
    referer: req.headers["referer"] || null,
    acceptLang: req.headers["accept-language"],
  };
  console.log(clientData);*/
  next();
});
//html login
app.use("/homepage", require("./routes/homepage"));
//html login
app.use("/login", require("./routes/login"));
//expo-app login
app.use("/apiLogin", require("./api/loginApi"));
//html register
app.use("/register", require("./routes/register"));
//expo-app register
app.use("/apiRegister", require("./api/registerApi"));
//expo-app news
app.use("/apiNews", require("./api/newsApi"));
//expo-app news
app.use("/apiDiary", require("./api/diaryApi"));
/*
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "templates", "login.html"));
});
*/
const port = 8500;
app.listen(port, () => console.log("serving on ", port));
