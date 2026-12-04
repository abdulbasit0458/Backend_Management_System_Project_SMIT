const mongoose = require("mongoose");
const schema = mongoose.Schema;

const classSchema = new schema({
    name: {type: String, required: true, maxlength: 100, minlength: 3},
    room: {type: String, required: true},
    teacher: {type: String, required: true},
});

const Class = mongoose.model("Class", classSchema);

module.exports = Class;