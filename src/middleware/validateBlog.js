
// Function to validate blog data
function validateBlog(req, res, next) {

    const { title, description } = req.body;

    // Check if the title is missing
if (!title) {
    return res.status(400).json({
        success: false,
        message: "Title is required",
        data: null
    });
}

// Check if the title is longer than 150 characters
if (title.length > 150) {
    return res.status(400).json({
        success: false,
        message: "Title cannot exceed 150 characters",
        data: null
    });
}

// Check if the description is missing
if (!description) {
    return res.status(400).json({
        success: false,
        message: "Description is required",
        data: null
    });
}
// Continue to the controller
next();
}

module.exports = validateBlog;