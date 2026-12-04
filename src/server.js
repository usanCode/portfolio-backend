

// Import environment variables
const { PORT } = require("./config/env");

// Import Prisma Client
const prisma = require("./config/prisma");

// Import Express app
const app = require("./app");

// Start server
async function start() {

    // Connect to PostgreSQL using Prisma
    await prisma.$connect();

    console.log("PostgreSQL connected (Prisma)");

    // Start Express server
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
}

start();


