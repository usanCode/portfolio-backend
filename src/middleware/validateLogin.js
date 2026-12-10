


// Function to validate login data
function validateLogin(req, res, next) {

    const { email, password } = req.body;

    const errors = [];

    // Check if the email is missing
    if (!email) {
        errors.push("Email is required");
    }

    // Check if the password is missing
    if (!password) {
        errors.push("Password is required");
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

module.exports = validateLogin;
