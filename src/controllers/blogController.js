

// 1. Import the database queries

const blogModel = require("../models/blogModel");
const { uploadImage, deleteImage } = require("../helpers/cloudinaryHelper");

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

    const { title, description } = req.body;

    let image = null;

    // Check if the user uploaded an image
    if (req.file) {
        image = await uploadImage(req.file.buffer, req.file.mimetype);
    }

    const blog = await blogModel.create({
        title,
        description,
        image_url: image ? image.secure_url : null,
        image_public_id: image ? image.public_id : null,
        author_id: req.user.id
    });

    res.status(201).json({
        success: true,
        message: "Blog created successfully",
        data: blog
    });
}



// Function to update an existing blog

async function updateBlog(req, res) {

    const { id } = req.params;
    const { title, description } = req.body;

    // Find the existing blog
    const existingBlog = await blogModel.findById(id);

    if (!existingBlog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }

    // Check whether the logged-in user owns this blog
        if (Number(existingBlog.author_id) !== Number(req.user.id)) {

            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this blog",
                data: null
                });
            }

    let image_url = existingBlog.image_url;
    let image_public_id = existingBlog.image_public_id;

    // Check if the user uploaded a new image
    if (req.file) {
        const image = await uploadImage(req.file.buffer, req.file.mimetype);

        image_url = image.secure_url;
        image_public_id = image.public_id;
    }

    const blog = await blogModel.update(
        id,
        title,
        description,
        image_url,
        image_public_id
    );

    // Delete the previous image after saving the new one
    if (req.file && existingBlog.image_public_id) {
        await deleteImage(existingBlog.image_public_id);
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

    // Find the blog before deleting it
    const existingBlog = await blogModel.findById(id);

    if (!existingBlog) {
        return res.status(404).json({
            success: false,
            message: "Blog not found",
            data: null
        });
    }
     // Check whether the logged-in user owns this blog
        if (Number(existingBlog.author_id) !== Number(req.user.id)) {

            return res.status(403).json({
                    success: false,
                    message: "You are not allowed to delete this blog",
                    data: null
                });

            }

    // Delete the blog from the database
    const blog = await blogModel.remove(id);

    // Delete its image from Cloudinary, if it has one
    if (existingBlog.image_public_id) {
        await deleteImage(existingBlog.image_public_id);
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