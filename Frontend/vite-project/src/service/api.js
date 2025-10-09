import axios from "axios";
import { getAccessToken } from "../utils/common-utils";

const url = "https://blog-application-backend-7acs.onrender.com";

export const userSignup = async (data) => {
    try {
        const response = await axios.post(`${url}/signup`, data);
        return response.data;
    } catch (error) {
        console.log("Error while userSignup API", error.message);
    }
}

export const userLogin = async (data) => {
    try {
        const response = await axios.post(`${url}/login`, data);
        return response.data;
    } catch (error) {
        console.log("Error while userLogin API", error.message);
    }
};

export const uploadFile = async (data) => {
    try {
        const response = await axios.post(`${url}/file/upload`, data);
        return response.data;
    } catch (error) {
        console.log("Error while file upload API", error.message);
    }
};

export const createPost = async (post) => {
    try {
        const token = getAccessToken();
        const response = await axios.post(`${url}/create`, post, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while creating post API", error.message);
    }
};

export const getAllPosts = async (params) => {
    try {
        const token = getAccessToken();
        const response = await axios.get(`${url}/posts`, {
            params,
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while fetching posts API", error.message);
    }
};

export const getPostById = async (id) => {
    try {
        const token = getAccessToken();
        const response = await axios.get(`${url}/post/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while fetching post by id API", error.message);
    }
};

export const updatePost = async (post) => {
    try {
        const token = getAccessToken();
        const response = await axios.put(`${url}/update/${post._id}`, post, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while calling updatePost API", error.message);
    }
};

export const deletePost = async (id) => {
    try {
        const token = getAccessToken();
        const response = await axios.delete(`${url}/delete/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while calling deletePost API", error.message);
    }
};

export const newComment = async (data) => {
    try {
        const token = getAccessToken();
        const response = await axios.post(`${url}/comment/new`, data, {
            headers: { Authorization: `Bearer ${token}` }
        });
        return response.data;
    } catch (error) {
        console.log("Error while calling newComment API", error.message);
    }
}

export const getAllComments = async (postId) => {
    try {
        const token = getAccessToken();
        const response = await axios.get(`${url}/comments/${postId}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return response.data;
    } catch (error) {
        console.log("Error while calling getAllComments API", error.message);
    }
}

export const deleteComment = async (id) => {
    try {
        const token = getAccessToken();
        const response = await axios.delete(`${url}/comment/delete/${id}`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return response.data;
    } catch (error) {
        console.log("Error while calling deleteComment API", error.message);
    }
}
