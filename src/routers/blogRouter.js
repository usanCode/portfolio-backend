

// 1. Import Express
const express = require("express");

// 2. Create a router
const router = express.Router();

// 3. Import the blog controller
const blogController = require("../controllers/blogController");
const validateBlog = require("../middleware/validateBlog");

// 4. Create a route to get all blogs
router.get("/", blogController.getAllBlogs);
router.get("/:id", blogController.getBlogById);
router.post("/", validateBlog, blogController.createBlog);
router.put("/:id", validateBlog, blogController.updateBlog);
router.delete("/:id", blogController.deleteBlog);



// 5. Export the router
module.exports = router;