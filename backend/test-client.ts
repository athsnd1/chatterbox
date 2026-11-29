import WebSocket from "ws";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { Message } from './src/types/message.type';


const rl = readline.createInterface({ input, output });

const name = await rl.question("What is your name? ");

const socket = new WebSocket("ws://localhost:3000");

socket.on("open", async () => {
    console.log(`Socket ${name} successfully connected!`);

    while(socket.readyState === WebSocket.OPEN) {

        const message = await rl.question("Enter your message here: \n");

        if(message.toLowerCase() === "exit") {
            socket.close();
            break;
        }

        socket.send(JSON.stringify({ name, message }));
    }
});


socket.on("message", (data) => {
    const rawMessage = data.toString();

    if (!rawMessage) {
        console.log("Received an empty message");
        return;
    }

    try {
        const message = JSON.parse(rawMessage);
        console.log(message);
    } catch (error) {
        console.error("Failed to parse message:", error);
    }
});

socket.on("close", () => {
    console.log(`Socket ${name} disconnected`);
    rl.close();
});

socket.on("error", (error) => {
    console.error("WebSocket error:", error);
})