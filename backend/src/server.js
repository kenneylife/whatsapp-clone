    // server.js

const path = require("path");
require("dotenv").config({ path: path.resolve(__dirname, "..", ".env") });

const mongoose =
require("mongoose");

const http =
require("http");

const { Server } =
require("socket.io");

const app =
require("./app");

const server =
http.createServer(app);

const io =
new Server(server,{
    cors:{
        origin:"*"
    }
});

require("./sockets")(io);

mongoose
.connect(process.env.MONGO_URI)
.then(()=>{

    server.listen(
        process.env.PORT || 5000,
        ()=>{
            console.log(
                "Server running on port "+ process.env.PORT
            );
        }
    );
});