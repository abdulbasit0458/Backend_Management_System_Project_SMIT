const cloudinary = require("cloudinary").v2;

cloudinary.config({
    cloud_name: process.env.CLOUDNARY_CLOUD_NAME,
    api_key: process.env.CLOUDNARY_API_KEY,
    api_secret: process.env.CLOUDNARY_API_SECRET,
});

console.log("Cloud Name", process.env.CLOUDNARY_CLOUD_NAME);
console.log("Cloud API Key", !!process.env.CLOUDNARY_API_KEY);
console.log("Cloud API Secret", !!process.env.CLOUDNARY_API_SECRET);

module.exports = cloudinary; 