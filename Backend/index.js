import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import Connection from "./database/db.js";
import Router from "./routes.js";

dotenv.config();

const app = express();

app.use(
    cors({
        origin: "https://blog-application-frontend-qlh6.onrender.com",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true,
    })
);
app.use(express.json());
app.use("/", Router);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is Running on Port Number ${PORT}`);
});

Connection();