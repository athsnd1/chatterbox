import api from "../lib/api";

export async function getMessages() {

    const response = await api.get("/api/message");

    return response.data;
}