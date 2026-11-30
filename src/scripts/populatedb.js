


// Load environment variables
require("../config/env");

const { Client } = require("pg");

const SQL = `
CREATE TABLE IF NOT EXISTS blogs (
    id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    title VARCHAR(150) NOT NULL,
    description TEXT NOT NULL,
    image_url TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO blogs (title, description, image_url)
SELECT *
FROM (
    VALUES
        ('Learning Node.js', 'An introduction to Node.js and backend development.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ2u7IvnmBKp74I_WfxKvWPekm1LaofWO_wU8sDOuw41g&s=10'),
        ('Learning PostgreSQL', 'An introduction to relational databases.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRIXmqvayYHS751FRz-8FaopXZ4viPXMvjhpS5zudKOng&s=10'),
        ('Building an API', 'Learning how to build an API with Express.', 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTs2c10yBRLgJXY-9qcYHZkGSdakPJVQATUAGqBoqEANA&s=10')
) AS sample_blogs(title, description, image_url)
WHERE NOT EXISTS (
    SELECT 1 FROM blogs
);
`;

async function main() {
    console.log("seeding...");

    const client = new Client({
        connectionString: process.env.DATABASE_URL
    });

    await client.connect();
    await client.query(SQL);
    await client.end();

    console.log("done");
}

main();