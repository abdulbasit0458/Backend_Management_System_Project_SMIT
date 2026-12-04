const mongoose = require("mongoose");
const schema = mongoose.Schema;

const studentSchema = new schema({
    name: {type: String, required: true, maxlength: 100, minlength: 3},
    age: {type: Number, required: true},
    gender: {type: String, required: true, enum: ["Male", "Female", "Other"]},
    course: {type: String, required: true},
    isActive: {type: Boolean, default: true},
    AdmissionDate: { type: Date, default: Date.now },
    class: { type: mongoose.Schema.Types.ObjectId, ref: "Class" }, 
    profileImage: {
        public_id: { type: String , default: null},
        url: { type: String, default: null},
    },  
});

const Student = mongoose.model("Student", studentSchema); 

module.exports = Student; 