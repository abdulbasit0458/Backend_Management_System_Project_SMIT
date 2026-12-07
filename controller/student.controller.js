const express = require("express");
const Student = require("../Models/student.js");
const Class = require("../Models/class.js");
const User = require("../Models/user.js");

const {
    uploadToCloudinary,
} = require("../Services/cloudinaryService.js");

const getSingleStudent = async (req, res) =>{
    // const singleStudent = await Student.findOne({name: "ali"});

    // res.json({code: 200, messsage:"single student find ", data: singleStudent});

    const {id} = req.params;
    const data = await User.findById(id);
    console.log("data", data);
    res.json({code: 200, messsage:"single student find ", data: data})
};


const studentList = async (req, res) =>{

  //  const studentlist = await Student.find(
//         {},
//     {
//         name: 1,
//         age: 1,
//         course: 1,
//         _id: 0
//     }

// ).sort({ name: -1 });
    // const data = await Student.countDocuments({ course: "AI" });

    const data = await Student.find({ course: "AI" });
    
   // res.json({code: 200, messsage:"student list find ", data: studentlist});
    res.json({code: 200, messsage:"student list find ", data: data});
};
  

//sir wala createStudent function
// const createStudent =async (req, res) =>{
//    const { name, age, gender, course, isActive } = req.body;
//    // const { name, age, gender, course, isActive } = req.formData; // changed from req.body to req.formData
//    // console.log("req.body", req.body);
//     const file = req.file;
//     console.log(file,"file")


//     //sir wala
//     //const {public_id, url} = await uploadToCloudinary(file);


//     //mera wala
//     const { public_id, secure_url } = await uploadToCloudinary(file.buffer);
//     console.log(public_id, secure_url, "cloudinary response data");

//      //console.log(public_id, url, "cloudinary response data");
    

//     const classId =  await Class.findOne({name: "Front End Development"}).select("_id");
//     console.log("classId", classId);
//     if (!classId) {
//         return res.status(400).json({status: 400, message: "Class not found"});
//     }
//     const data  = null;
// //     const data = await Student.create(
// //         {
// //             name,
// //             age,
// //             gender,
// //             course: "MERN" || course,
// //             isActive,
// //             class: classId._id, // added id ._id on own
// //             profileImage: { // added profile image fields
// //                 public_id: null,
// //                 url: null
// //             }
// // });

// //     const { name, age, gender, course, isActive,class: className } = req.body;

// //     const classId =  await Class.findOne({name: className}).select("_id");
// //     console.log("classId", classId);
// //     if (!classId) {
// //         return res.status(400).json({status: 400, message: "Class not found"});
// //     }
    
// //     const data = await Student.create(
// //         {
// //             name,
// //             age,
// //             gender,
// //             course: course,
// //             isActive,
// //             class: classId._id // added id ._id on own
// // });

// // const data = await Student.insertMany([{
// //         name: "ali",
// //         age: 20,
// //         gender: "Male",
// //         course: "computer science",
// //         isActive: false,
// //     },
// // {
// //         name: "yasir",
// //         age: 20,
// //         gender: "Male",
// //         course: "AI",
// //         isActive: true,
// // }]);

//     res.json({status:201, message:"student created successfully",data: data});
// };



//create mera wala

const createStudent = async (req, res) => {
    try {
        const { name, age, gender, course, isActive } = req.body;

        // Step 1: Get uploaded image
        const file = req.file;
        console.log(file, "file");
        if (!file) {
            return res.status(400).json({
                status: 400,
                message: "Please upload a profile image"
            });
        }

        console.log("Is Buffer:", Buffer.isBuffer(file.buffer));

        // Step 2: Upload image to Cloudinary

        //sir wala
        // const { public_id, secure_url } =
        //     await uploadToCloudinary(file.buffer);


        //mera wala
            const cloudinaryResult = await uploadToCloudinary(file.buffer);

        console.log("Cloudinary Result:", cloudinaryResult);

        // console.log("Cloudinary Public ID:", public_id);
        // console.log("Cloudinary URL:", secure_url);

        // Step 3: Find class
        const classId = await Class.findOne({
            name: "Front End Development"
        }).select("_id");

        if (!classId) {
            return res.status(400).json({
                status: 400,
                message: "Class not found"
            });
        }

        // Step 4: Save student in MongoDB
        const data = await Student.create({
            name,
            age,
            gender,
            course,
            isActive,
            class: classId._id,
            profileImage: {
                public_id: cloudinaryResult.public_id,
                url: cloudinaryResult.secure_url
            }
        });

        // Step 5: Send response
        res.status(201).json({
            status: 201,
            message: "Student created successfully",
            data: data,
            //cloudinary: cloudinaryResult
        });

    } catch (error) {
        console.error("Create Student Error:", error);

        res.status(500).json({
            status: 500,
            message: error.message
        });
    }
};





const deleteStudent = (req, res) =>{
    res.send("student deleted");
};

const updateSingleStudent =  async(req, res) =>{
    try{

        const data = await Student.updateOne(
            {
                name: "ali"
            },
            {
                $set: {course: "Data|Science"}
            }
        );
        res.json({status:200, message:"Student updated successfully", data: data});
    }catch(error){

        res
        .status(500)
        .json({status:500, message:"Error updating student", data: error});
    }
};
 
module.exports = { studentList, createStudent, getSingleStudent , updateSingleStudent, deleteStudent }; 
 