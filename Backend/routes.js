import express from "express";

// Path of Controller Files
import { loginUser, SignupUser } from "./Controllers/user-controller.js";
import { getImage, uploadImage } from "./Controllers/image-controller.js";
import { createPost, deletePost, getAllPosts, getPost, updatePost } from "./Controllers/post-controller.js";
import { authenticateToken } from "./Controllers/jwt-controller.js";
import { deleteComment, getAllComments, newComment } from "./Controllers/comment-controller.js";

// Path of Middleware File
import upload from "./middleware/upload.js";

const Router = express.Router();

//Routes.......................

// User-Controller 
Router.post("/signup", SignupUser);
Router.post("/login", loginUser);

// Image-Controller
Router.post("/file/upload", upload.single("file"), uploadImage);
Router.get("/file/:filename", getImage);

// Post-Controller
Router.post("/create", authenticateToken, createPost);
Router.get("/posts", authenticateToken, getAllPosts);
Router.get("/post/:id", authenticateToken, getPost);
Router.put("/update/:id", authenticateToken, updatePost);
Router.delete("/delete/:id", authenticateToken, deletePost);

// Comment-Controller
Router.post("/comment/new", authenticateToken, newComment);
Router.get("/comments/:id", authenticateToken, getAllComments);
Router.delete("/comment/delete/:id", authenticateToken, deleteComment);

export default Router;