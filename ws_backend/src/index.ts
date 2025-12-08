
import WebSocket, { WebSocketServer } from "ws"
import express from "express"


const app = express();

const wss = new WebSocketServer({ port : 8080 });

wss.on("connection", (socket)=>{
    socket.on( "error", console.error)

    socket.on("message", (data, isBinary)=>{
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(data, { binary: isBinary })
            }
        });
    })

    socket.send("hello from server")
})