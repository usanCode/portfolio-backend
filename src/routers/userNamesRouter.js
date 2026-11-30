
//Step 1. Import Express and the controller functions

const express = require("express");

const {
    getUsernames,
    displayNewUsernameForm,
    createUsername
} = require("../controllers/userNamesController");

const router = express.Router();

//Step 2. Define the three routes

// Route to get usernames
router.get("/", getUsernames);

// Route to display the username form
router.get("/new", displayNewUsernameForm);

// Route to receive the submitted username
router.post("/new", createUsername);

//Step 3. Export the router

module.exports = router;