// Import the Prisma client
const prisma = require("../config/prisma");
// Fields to retrieve about the blog author
const withAuthor = {
    author: {
        select: {
            id: true,
            name: true
        }
    }
};

// Function to retrieve all blogs, newest first
async function getAll() {
    const blogs = await prisma.blog.findMany({
        orderBy: {
            created_at: "desc"
        },
        include: withAuthor
    });

    return blogs;
}


// Function to search blogs by title
async function search(searchBlog) {

    const blogs = await prisma.blog.findMany({
        where: {
            title: {
                contains: searchBlog,
                mode: "insensitive"
            }
        },
        include: withAuthor
    });

    return blogs;
}

// Function to find a blog by ID
async function findById(id) {

    const blogId = Number(id);

    // Check if the ID is a valid number
    if (Number.isNaN(blogId)) {
        return null;
    }

    const blog = await prisma.blog.findUnique({
    where: {
        id: blogId
    },
    include: withAuthor
    });

    return blog;
}

// Function to create a new blog
async function create({ title, description, image_url, image_public_id, author_id }) {

    return prisma.blog.create({
        data: {
                title,
                description,
                image_url,
                image_public_id,
                author_id
            },
        include: withAuthor
    });
}

// Function to update an existing blog
async function update(id, title, description, image_url, image_public_id) {

    const blogId = Number(id);

    // Check if the ID is a valid number
    if (Number.isNaN(blogId)) {
        return null;
    }

    try {
        const blog = await prisma.blog.update({
            where: {
                    id: blogId
                    },
            data: {
                     title,
                     description,
                     image_url,
                     image_public_id
                    },
                    include: withAuthor
                });

        return blog;

    } catch (error) {

        // Check if the blog does not exist
        if (error.code === "P2025") {
            return null;
        }

        throw error;
    }
}

// Function to remove a blog
async function remove(id) {

    const blogId = Number(id);

    // Check if the ID is a valid number
    if (Number.isNaN(blogId)) {
        return null;
    }

    try {
        const blog = await prisma.blog.delete({
            where: {
                id: blogId
            }
        });

        return blog;

    } catch (error) {

        // Check if the blog does not exist
        if (error.code === "P2025") {
            return null;
        }

        throw error;
    }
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