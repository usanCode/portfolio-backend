


// Import the Prisma database connection
const prisma = require("../config/prisma");

// Fields that are safe to return to the application
const publicFields = {
    id: true,
    name: true,
    email: true,
    created_at: true
};

// Function to find a user by email
async function findByEmail(email) {

    const user = await prisma.user.findUnique({
        where: {
            email
        }
    });

    return user;
}

// Function to find a user by ID
async function findById(id) {

    const user = await prisma.user.findUnique({
        where: {
            id
        },
        select: publicFields
    });

    return user;
}

// Function to create a new user
async function create({ name, email, password }) {

    const user = await prisma.user.create({
        data: {
            name,
            email,
            password
        },
        select: publicFields
    });

    return user;
}

// Export all user functions
module.exports = {
    findByEmail,
    findById,
    create
};
