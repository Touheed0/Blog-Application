import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const Connection = async () => {
    const USERNAME = process.env.DB_USERNAME;
    const PASSWORD = process.env.DB_PASSWORD;

    const URL = `mongodb+srv://${USERNAME}:${PASSWORD}@blog-application.ubcm92o.mongodb.net/?retryWrites=true&w=majority&appName=Blog-Application`
    try {
        await mongoose.connect(URL);
        console.log("Data Base Connected Successfully");
    } catch (error) {
        console.log(error.message);
    }
}

export default Connection;