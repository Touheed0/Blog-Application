import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    username: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
        // minlength: 8
    }
}, { timestamps: true });

const User = mongoose.model("user", userSchema);

export default User;