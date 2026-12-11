const http = require('http');
const express = require('express');
const path = require('path');
const {Server} = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

io.on('connection', (socket) => {
    console.log('A user connected');
})

// Static files
app.use(express.static(path.resolve( "./public")));

app.get("/", (req, res) => {
    return res.sendFile(path.join( "public", "index.html"));
});

server.listen(3000, () => {
    console.log('Server is Started on port 3000');
});