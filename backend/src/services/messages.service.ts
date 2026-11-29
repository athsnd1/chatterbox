import prisma from "../config/prisma.js";
import { Message } from "../types/message.type.js";


export async function createMessage(data: Message) {

    try {
        return await prisma.message.create({
            data: {
                name: data.name,
                message: data.message
            }
        });
    } catch (error) {
        console.error(error);
    }

}

export async function getMessages() {

    try {
        const result = await prisma.message.findMany({
            orderBy: {
                createdAt: "asc"
            }
        });
        return result;
    } catch (error) {
        console.error(error);
    }
}