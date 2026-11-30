import "dotenv/config";
import express from "express";
import messageRouter from "./routes/messages.routes.js";
import cors from "cors";

const app = express();

app.use(cors({
    origin: process.env.CLIENT_URL
}));

app.use(express.json());


app.get("/health", (_req, res) => {
    res.json({
        message: "Chatterbox API is up and running"
    });
});

app.use("/api", messageRouter);

export default app;