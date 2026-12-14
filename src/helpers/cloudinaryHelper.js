

const cloudinary = require("../config/cloudinary");

// Upload an image to Cloudinary

async function uploadImage(buffer, mimetype) {
    const imageData = `data:${mimetype};base64,${buffer.toString("base64")}`;

    const result = await cloudinary.uploader.upload(imageData);

    return {
        secure_url: result.secure_url,
        public_id: result.public_id
    };
}


// Delete an image from Cloudinary
async function deleteImage(publicId) {
    await cloudinary.uploader.destroy(publicId);
}

module.exports = {
    uploadImage,
    deleteImage
};
