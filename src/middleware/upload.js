
const multer = require("multer");

// Store the uploaded image temporarily in memory
const storage = multer.memoryStorage();

// Accept only JPG, PNG, and WEBP images
function fileFilter(req, file, cb) {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (allowedTypes.includes(file.mimetype)) {
        cb(null, true);
    } else {
        const error = new Error("Only JPG, PNG, and WEBP images are allowed.");
        error.status = 400;
        cb(error);
    }
}

const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;
