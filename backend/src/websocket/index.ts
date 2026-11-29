import { WebSocketServer, WebSocket } from "ws";
import type { Server } from "http";
import { Message } from "../types/message.type.js";
import { createMessage } from "../services/messages.service.js";

export function initializeWebSocketServer(server: Server) {

    const wss = new WebSocketServer({ server });

    wss.on("connection", (socket) => {
        console.log("A client connected");

        socket.on("message", async (data) => {
            try {
                const message = JSON.parse(data.toString());

                const savedMessage = await createMessage(message);

                console.log(`Message from Socket ${message.name}: ${message.message}`);
                
                wss.clients.forEach((client) => {
                    if(client.readyState === WebSocket.OPEN) {
                        client.send(JSON.stringify(savedMessage));
                    }
                });
            } catch (error) {
                console.error("Message processing error:", error);
            }
        });

        socket.on("close", () => {
            console.log("A client closed a connection");
        });

        socket.on("error", (error) => {
            console.error("WebSocket Error:", error);
        });
    });

    return wss;
}