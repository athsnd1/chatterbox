import express from "express";
import * as messageController from "../controllers/messages.controller.js";

const router = express.Router();

router.post("/message", messageController.createMessageController);

router.get("/message", messageController.getMessagesController);

export default router;