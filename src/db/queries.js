
//1. Import the connection pool

const pool = require("./pool");

//2. Retrieve all usernames

async function getAllUsernames() {
  const { rows } = await pool.query("SELECT * FROM usernames");
  return rows;
}

//3. Insert a username

async function insertUsername(username) {
  await pool.query("INSERT INTO usernames (username) VALUES ($1)", [username]);
}

/* 

Notice $1 and [username].
$1 is a placeholder. PostgreSQL replaces it with the value supplied in the array.
This is called a parameterized query. It helps protect your application against SQL injection.

*/

/*
COMMENTED WE'RE USING PRISMA NOW, SO WE DON'T NEED THESE FUNCTIONS ANYMORE
============================================================================
// Function to retrieve all blogs

async function getAllBlogs() {

    // Get all blogs from PostgreSQL
    const { rows } = await pool.query("SELECT * FROM blogs");

    return rows;
}

// Function to insert a new blog
async function createBlog(title, description, image_url) {
    const { rows } = await pool.query(
        "INSERT INTO blogs (title, description, image_url) VALUES ($1, $2, $3) RETURNING *",
        [title, description, image_url]
    );

    return rows[0];
}

// Function to update an existing blog
async function updateBlog(id, title, description, image_url) {

    const { rows } = await pool.query(
        "UPDATE blogs SET title = $1, description = $2, image_url = $3, updated_at = CURRENT_TIMESTAMP WHERE id = $4 RETURNING *",
        [title, description, image_url, id]
    );

    return rows[0];
}

// Function to delete an existing blog
async function deleteBlog(id) {

    const { rows } = await pool.query(
        "DELETE FROM blogs WHERE id = $1 RETURNING *",
        [id]
    );

    return rows[0];
} 
    */

//4. Export the functions

module.exports = {
  getAllUsernames,
  insertUsername,
  /*
  getAllBlogs,
  createBlog,
  updateBlog,
  deleteBlog
  */
};

