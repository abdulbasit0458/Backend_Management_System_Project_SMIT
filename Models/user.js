const mongoose = require("mongoose");
const schema = mongoose.Schema;

const userSchema = new schema({
    name: {type: String, required: true, maxlength: 100, minlength: 3},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    role: {type: String, required: true, enum: ["admin", "student","teacher"]},
    refreshToken: {type: String, default: null},
});

const User = mongoose.model("User", userSchema);

module.exports = User;