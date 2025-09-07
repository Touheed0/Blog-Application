//Model and Schema
import Comment from "../models/comment.js";

export const newComment = async (request, response) => {
    try {
        const newComment = new Comment(request.body);
        newComment.save();

        return response.status(200).json({ message: "Comment save Successfully" })
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const getAllComments = async (request, response) => {
    try {
        const comments = await Comment.find({ postId: request.params.id });

        return response.status(200).json(comments);
    } catch (error) {
        return response.status(500).json(error.message);
    }
}

export const deleteComment = async (request, response) => {
    try {
        const comment = await Comment.findById(request.params.id);
        await comment.deleteOne();

        return response.status(200).json({ message: "Comment deleted successfully" })
    } catch (error) {
        return response.status(500).json(error.message);
    }
}