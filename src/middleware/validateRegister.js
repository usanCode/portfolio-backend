


// Function to validate registration data
function validateRegister(req, res, next) {

    const { name, email, password } = req.body;

    const errors = [];

    // Check if the name is missing
    if (!name || !name.trim()) {
        errors.push("Name is required");
    }

    // Check if the name is longer than 50 characters
    if (name && name.length > 50) {
        errors.push("Name cannot exceed 50 characters");
    }

    // Check if the email is missing or invalid
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errors.push("A valid email is required");
    }

    // Check if the password is shorter than 8 characters
    if (!password || password.length < 8) {
        errors.push("Password must be at least 8 characters");
    }

    // Return errors if validation fails
    if (errors.length > 0) {
        return res.status(400).json({
            success: false,
            errors
        });
    }

    // Continue to the controller
    next();
}

module.exports = validateRegister;
