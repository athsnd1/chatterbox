import "dotenv/config";
import app from "./app.js";
import { initializeWebSocketServer } from "./websocket/index.js";
import { createServer } from "http";

const PORT = Number(process.env.PORT) || 3000;

const server = createServer(app);

initializeWebSocketServer(server);

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
