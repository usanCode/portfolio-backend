
// Import the database queries
const db = require("../db/queries");


// Function to get usernames
async function getUsernames(req, res) {

    // Get all usernames from PostgreSQL
    const usernames = await db.getAllUsernames();

    console.log("Usernames: ", usernames);
   res.json({
    result: usernames 
   });
    //res.send("Usernames: " + usernames.map(user => user.username).join(", "));
}

// Function to display the new username form
function displayNewUsernameForm(req, res) {
    res.status(200).json({
        success: true,
        message: "Use POST /api/usernames/new with a JSON username",
        example: {
            username: "sana"
        }
    });
} 


// Function to create a username
async function createUsername(req, res) {

    // Retrieve the submitted username
    const username = req.body.username;

    // Insert the username into PostgreSQL
    await db.insertUsername(username);

    console.log(`Received username: ${username}`);

    // Redirect to the homepage
    res.json({
        message: " User created successfully! "
    });

    //res.redirect("/");

}

//Makes them available to other files: Export controller functions

module.exports = {
    getUsernames,
    displayNewUsernameForm,
    createUsername
};

