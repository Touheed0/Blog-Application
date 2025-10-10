import mongoose from "mongoose";

const url = "https://blog-application-backend-cbvy.onrender.com";

let gridfsBucket;
const conn = mongoose.connection;

conn.once("open", () => {
    gridfsBucket = new mongoose.mongo.GridFSBucket(conn.db, {
        bucketName: "photos"
    });
});

export const uploadImage = (request, response) => {
    if (!request.file) {
        return response.status(404).json({ message: "file not found" });
    }

    const filename = `${Date.now()}-${request.file.originalname}`;
    const uploadStream = gridfsBucket.openUploadStream(filename);

    uploadStream.end(request.file.buffer);

    uploadStream.on("finish", () => {
        const imageUrl = `${url}/file/${filename}`;
        return response.status(200).json({ imageUrl });
    });

    uploadStream.on("error", (err) => {
        return response.status(500).json({ error: err.message });
    });
};

export const getImage = async (request, response) => {
    try {
        const files = await conn.db.collection("photos.files").findOne({ filename: request.params.filename });

        if (!files) {
            return response.status(404).json({ message: "File not found" });
        }

        const readStream = gridfsBucket.openDownloadStreamByName(request.params.filename);
        readStream.pipe(response);
    } catch (error) {
        return response.status(500).json({ error: error.message });
    }
};