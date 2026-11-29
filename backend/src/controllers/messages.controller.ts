import type { Request, Response } from "express";
import * as messagesService from "../services/messages.service.js";

export async function createMessageController(req: Request, res: Response) {

    const { name, message } = req.body;

    if(!name || !message) {
        return res.status(404).json({ message: "Name and message are required!" });
    }

    await messagesService.createMessage({name, message});

    return res.status(201).json({ message: "Message successfully created" });
   
};

export async function getMessagesController(req: Request, res: Response) {

    const result = await messagesService.getMessages();

    return res.status(200).json(result);
    
};