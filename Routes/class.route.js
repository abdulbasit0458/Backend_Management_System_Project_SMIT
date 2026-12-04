const express =  require("express");
const route = express.Router();

const {classList, createClass}  =require("../controller/class.controller.js");

route.get("/", classList).post("/",createClass);


module.exports = route;     