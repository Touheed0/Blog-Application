import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

//Models
import User from "../models/user.js";
import Token from "../models/token.js";

dotenv.config();


export const SignupUser = async (request, response) => {
    try {
        const { name, username, password } = request.body;
        // 1. If user already exist
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return response.status(400).json("User already exist");
        }

        // 2. Hash password
        const hashPassword = await bcrypt.hash(password, 10);

        // 3. Save the new User
        const newUser = new User({ name, username, password: hashPassword });
        await newUser.save();

        return response.status(200).json({ message: "Signup Successfully" })
    } catch (error) {
        return response.status(500).json(error.message);
    }
}


export const loginUser = async (request, response) => {
    try {
        const user = await User.findOne({ username: request.body.username });
        if (!user) {
            return response.status(400).json({ message: "username does not matched" });
        }

        const comparePassword = await bcrypt.compare(request.body.password, user.password);
        if (comparePassword) {
            const accessToken = jwt.sign(user.toJSON(), process.env.ACCESS_SECRET_KEY, { expiresIn: "15m" });
            const refreshToken = jwt.sign(user.toJSON(), process.env.REFRESH_SECRET_KEY);

            const newToken = new Token({ token: refreshToken });
            await newToken.save();

            return response.status(200).json({ accessToken: accessToken, refreshToken: refreshToken, name: user.name, username: user.username });
        } else {
            return response.status(400).json({ message: "password not matched" });
        }
    } catch (error) {
        return response.status(500).json(error.message);
    }
}