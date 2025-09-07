import express from "express";
import cors from "cors";

import Connection from "./database/db.js";
import Router from "./routes.js";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/", Router);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server is Running on Port Number ${PORT}`);
});

Connection();