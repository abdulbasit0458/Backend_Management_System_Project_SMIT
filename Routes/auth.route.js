const express =  require("express");
const route = express.Router();
const { signup, login, verifyEmail }  =require("../controller/auth.controller.js");

route.post("/signup", signup);


route.post("/login", login);

route.post("/verify-email", verifyEmail);

module.exports = route;