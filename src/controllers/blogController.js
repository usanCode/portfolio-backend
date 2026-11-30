

// 1. Import the database queries

const blogModel = require("../models/blogModel");

// Function to get all blogs or search blogs
async function getAllBlogs(req, res) {

    const { search } = req.query;

    let blogs;

    if (search) {
        blogs = await blogModel.search(search);
    } else {
        blogs = await blogModel.getAll();
    }

    res.json({
        success: true,
        message: "Blogs retrieved successfully",
        data: blogs
    });
}

// Function to get one blog by ID
async function getBlogById(req, res) {

    const { id } = req.params; // req.params gives us the ID from the URL.

    const blog = await blogModel.findById(id);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }

    res.status(200).json({
        success: true,
        message: "Blog retrieved successfully",
        data: blog
    });
}

// Function to create a new blog
async function createBlog(req, res) {

    const { title, description, image_url } = req.body;

    const blog = await blogModel.create(title, description, image_url);

    res.status(201).json({
        success: true,  //success: true tells us the operation succeeded.
        message: "Blog created successfully", //describes what happened.
        data: blog  //data contains the newly created blog.
    });
}


// Function to update an existing blog
async function updateBlog(req, res) {

    const { id } = req.params;
    const { title, description, image_url } = req.body;

    const blog = await blogModel.update(id, title, description, image_url);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }

    res.status(200).json({
        success: true,
        message: "Blog updated successfully",
        data: blog
    });
}


// Function to delete a blog
async function deleteBlog(req, res) {

    const { id } = req.params;

    const blog = await blogModel.remove(id);

    if (!blog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }

    res.status(200).json({
        success: true,
        message: "Blog deleted successfully",
        data: blog
    });
}


// 3. Export the controller function

module.exports = {
    getAllBlogs,
    getBlogById,
    createBlog,
    updateBlog,
    deleteBlog
};