import express from "express";
import http from "http"
import { Server } from "socket.io";
import cors from "cors"
import { roomHandler } from "./room/index.ts"

const port = 8000

const app = express()

app.use(cors())

const server = http.createServer(app)

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
})
//subscribe part
io.on("connection", (socket) => {
    console.log('user is conneceted')
    roomHandler(socket)
    socket.on("disconnect", () => {
        console.log('user is disconneceted')
    })

})

server.listen(port, () => {
    console.log("listening on port", port)
})