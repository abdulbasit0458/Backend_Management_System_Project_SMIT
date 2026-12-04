const cloudinary = require("../config/cloudinary").v2;

const uploadToCloudinary = (buffer) => {

    return new Promise((resolve, reject) => {

        cloudinary.uploader.upload(
            buffer,
            {folder: "student-management/students",
            resource_type : "image",
        },
        (error, result) => {
            if (error) {
                return reject(error);
            }
            resolve(result);
        },
        );

    });

};



    const deleteFromCloudinary = async (publicId) => {
        return cloudinary.uploader.destroy(publicId,{
            resource_type : "image",
        });

    };  

module.exports = {
    uploadToCloudinary,
    deleteFromCloudinary,

};
