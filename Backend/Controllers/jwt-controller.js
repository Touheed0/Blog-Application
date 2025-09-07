import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export const authenticateToken = (request, response, next) => {
    const token = request.headers['authorization']?.split(' ')[1];
    if (!token) {
        return response.status(401).json({ message: "token is missing" });
    }

    jwt.verify(token, process.env.ACCESS_SECRET_KEY, (error, user) => {
        if (error) {
            return response.status(403).json({ message: "Invalid Token" });
        }
        request.user = user;
        next();
    });
};