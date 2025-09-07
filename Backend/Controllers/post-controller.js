//Models and Schema
import Post from "../models/post.js";

export const createPost = async (request, response) => {
    try {
        const post = new Post(request.body);
        await post.save();

        return response.status(200).json("post saved successfully");
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const getAllPosts = async (request, response) => {
    try {
        const { category } = request.query;
        const allPosts = await Post.find(category ? { categories: category } : {});

        return response.status(200).json(allPosts);
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const getPost = async (request, response) => {
    try {
        const post = await Post.findById(request.params.id);

        return response.status(200).json(post);
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const updatePost = async (request, response) => {
    try {
        const post = await Post.findById(request.params.id);
        if (!post) {
            return response.status(404).json({ message: "Post not found" });
        }

        await Post.findByIdAndUpdate(request.params.id, { $set: request.body });
        return response.status(200).json({ message: "Post updated Successfully" });
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const deletePost = async (request, response) => {
    try {
        const post = await Post.findById(request.params.id);
        if (!post) {
            return response.status(404).json({ message: "Post not found" });
        }

        await post.deleteOne();
        return response.status(200).json({ message: "Post deleted Successfully" });
    } catch (error) {
        return response.status(500).json(error.message);
    }
}