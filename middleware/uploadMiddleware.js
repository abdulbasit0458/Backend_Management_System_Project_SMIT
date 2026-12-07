const multer  = require("multer");

const storage = multer.memoryStorage();

const  fileFilter = (req, file, cb) => {

    const allowedFileTypes = ["image/jpeg", "image/jpg", "image/png"];
    if (allowedFileTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type. Only JPEG, JPG, and PNG are allowed."), false);
    }
};

const upload = multer({ 
    storage: storage,
     fileFilter: fileFilter ,

     limits: {
        fileSize: 1024 * 1024 * 10, // Limit file size to 10MB
    }
});

module.exports = upload; 

