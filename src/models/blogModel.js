// Import the database connection pool
const pool = require("../config/db");

// Function to retrieve all blogs, newest first
async function getAll() {
    const { rows } = await pool.query(
        "SELECT * FROM blogs ORDER BY created_at DESC"
    );

    return rows;
}


// Function to search blogs by title
async function search(searchBlog) {
    const { rows } = await pool.query(
        "SELECT * FROM blogs WHERE title ILIKE $1",
        [`%${searchBlog}%`]
    );

    return rows;
}

// Function to find a blog by ID
async function findById(id) {
    const { rows } = await pool.query(
        "SELECT * FROM blogs WHERE id = $1",
        [id]
    );

    return rows[0];
}

// Function to create a new blog
async function create(title, description, image_url) {

    const { rows } = await pool.query(
        "INSERT INTO blogs (title, description, image_url) VALUES ($1, $2, $3) RETURNING *",
        [title, description, image_url]
    );

    return rows[0];
}

// Function to update an existing blog
async function update(id, title, description, image_url) {

    const { rows } = await pool.query(
        "UPDATE blogs SET title = $1, description = $2, image_url = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *",
        [title, description, image_url, id]
    );

    return rows[0];
}

// Function to remove a blog
async function remove(id) {

    const { rows } = await pool.query(
        "DELETE FROM blogs WHERE id = $1 RETURNING *",
        [id]
    );

    return rows[0];
}

// Export all blog functions
module.exports = {
    getAll,
    search,
    findById,
    create,
    update,
    remove
};