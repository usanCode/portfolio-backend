


const jwt = require("jsonwebtoken");
const { JWT_SECRET, JWT_EXPIRES_IN } = require("../config/env");

// Function to generate a JWT for a user
function generateToken(user) {

    const token = jwt.sign(
        { id: user.id },
        JWT_SECRET,
        { expiresIn: JWT_EXPIRES_IN }
    );

    return token;
}

module.exports = generateToken;

