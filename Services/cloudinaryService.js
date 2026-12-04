const cloudinary = require("../config/cloudinary");
const { Readable } = require("stream");


// //sir wala upload cloudnairy function
// const uploadToCloudinary = (buffer) => {

//     return new Promise((resolve, reject) => {

//       const uploadStream =  cloudinary.uploader.upload_stream(
//             {folder: "student-management/students",
//             resource_type : "image",
//         },
//         (error, result) => {
//             if (error) {
//                 console.error("Cloudinary upload error:", error); 
//                 return reject(error);
//             }
//             resolve(result);
//         },
//         );

//     });

// };

//mera wala upload cloudnairy function
const uploadToCloudinary = (buffer) => {

    return new Promise((resolve, reject) => {

        if (!buffer) {
            return reject(new Error("Image buffer is missing"));
        }

        const uploadStream = cloudinary.uploader.upload_stream(
            {
                folder: "student-management/students",
                resource_type: "image",
            },
            (error, result) => {

                if (error) {
                    console.error("Cloudinary upload error:", error);
                    return reject(error);
                }

                console.log("Image uploaded successfully:", result.secure_url);

                resolve(result);
            }
        );

        // IMPORTANT: Send buffer to Cloudinary
        uploadStream.end(buffer);

    });

};


//mera wala
// const uploadToCloudinary = (buffer) => {
//     return new Promise((resolve, reject) => {

//         const uploadStream = cloudinary.uploader.upload_stream(
//             {
//                 folder: "student-management/students",
//                 resource_type: "image",
//             },
//             (error, result) => {
//                 if (error) {
//                     console.error("Cloudinary upload error:", error);
//                     return reject(error);
//                 }
//                 resolve(result);
//             }
//         );

//         uploadStream.end(buffer);
//     });
// };


    const deleteFromCloudinary = async (publicId) => {
        return cloudinary.uploader.destroy(publicId,{
            resource_type : "image",
        });

    };  

module.exports = {
    uploadToCloudinary,
    deleteFromCloudinary,

};
