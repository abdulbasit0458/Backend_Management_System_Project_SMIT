
//20 oct
// const express = require("express");
// const app  = express();


// app.get("/",(req,res)=>{
//     res.send("Hello WOrld");    
// });

// app.get("/about",(req,res)=>{
//     res.send("This Is About Page");    
// });

// app.listen(3000,()=>{
//     console.log("Server is running on port 3000")
// });



// const express = require('express');
// const app = express();
// const port = 3000; 

// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// app.delete("/about", (res,req) =>   {
//     res.send("About page is deleted");
// });

// app.get("/students",(req,res) => {
//     res.json({
//         students:[
//             {
//                 name: "Basit",
//                 age: 20,
//                 major: "Computer Science"

//             },
//             {
//                 name: "ABC",
//                 age: 23,
//                 major: "Software"
//             }
//         ],
//     });
// });

// app.listen(port, () => {
//     console.log(`Example app listening on port ${port}`);
// });





//database methods
//get post delete patch put 
// 



// 22 oct

// const express = require("express");
// const app  = express();


// app.get("/",(req,res)=>{
//     res.send("Hello WOrld");    
// });

// app.get("/about",(req,res)=>{
//     res.send("This Is About Page");    
// });

// app.listen(3000,()=>{
//     console.log("Server is running on port 3000")
// });



//27 oct

//end points
// client feed page on facebook 
// on backend we have feed and its 2 child(endpoints) like of same reels and marketplace page
// each page has endpoints
// feed endpoints get all videos and get all images , post


const express = require('express');
const dotenv = require("dotenv");  // inport env
dotenv.config();
const app = express();
const cors = require("cors");
   
const morgan = require("morgan");
const { rateLimit } = require("express-rate-limit");
const studentRoute= require("./Routes/student.route"); 
const classRoute= require("./Routes/class.route");
const authRoute= require("./Routes/auth.route");


const port = process.env.PORT || 3000;
const limiter = rateLimit(
    {
        windowMs: 15 * 60 * 1000,
        limit: 5,
        standardHeaders: "draft-8",
        legacyHeaders: false,
        ipv6Subnet: 56,
    }
);
app.use(cors({
    origin: "*",
})); 
//routing groups kar raha hai
app.use(express.json());


app.use(morgan("tiny"))
app.use(limiter);

app.use(express.urlencoded({ extended: true }));

//connectDB(); //database connection
const connectDB = require("./config/db");
connectDB();
app.use("/api/students", studentRoute);

app.use("/api/class", classRoute);

app.use("/api/auth", authRoute);




// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// app.delete("/about", (res,req) =>   {
//     res.send("About page is deleted");
// });


 
// app.get("/students",(req,res) => {
//     res.json({
//         students:[
//             {
//                 name: "Basit",
//                 age: 20,
//                 major: "Computer Science"

//             },
//             {
//                 name: "ABC",
//                 age: 23,
//                 major: "Software"
//             }
//         ],
//     });
// });

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});


app.get("/", (req, res) => {
    res.send("Hello World!");
});
//database methods
//get post delete patch put 
// 



//testing

// console.log("Cloud Name", process.env.CLOUDNARY_CLOUD_NAME);
// console.log("Cloud API Key", process.env.CLOUDNARY_API_KEY);
// console.log("Cloud API Secret", process.env.CLOUDNARY_API_SECRET); 