const express =  require("express");
const route = express.Router();

const multer = require("multer");


const upload = require("../middleware/uploadMiddleware.js");
const {studentList, createStudent, getSingleStudent, deleteStudent,
     updateSingleStudent}  =require("../controller/student.controller.js");


     const { protect, allowRoles} = require("../middleware/authmiddleware.js");

route.get("/", studentList).post("/",upload.single("profileImage"),createStudent);

route
.get("/:id", [protect, allowRoles("student")],getSingleStudent)
.delete("/:id",[protect ],deleteStudent)
.put("/:id",[protect],updateSingleStudent); 
module.exports = route;
