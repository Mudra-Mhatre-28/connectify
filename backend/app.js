// mudramhatre189_db_user
// WInOpV8JIWHjH47j
// mongodb+srv://mudramhatre189_db_user:<db_password>@cluster0.aojnqyg.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0

import express, { urlencoded } from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js"; 
import user_routes from "./routes/user_routes.js"



const app = express();
const server = createServer(app);
const io = connectToSocket(server);


app.set("port",(process.env.PORT || 8000));
app.use(cors());
app.use(express.json({limit:"40kb"}));
app.use(express.urlencoded({limit:"40kb",extended:true}))
app.use("/api/v1/users",user_routes);




const start = async()=>{
    app.set("mongo_user");
    const connectionDb = await mongoose.connect("mongodb+srv://mudramhatre189_db_user:WInOpV8JIWHjH47j@cluster0.aojnqyg.mongodb.net/");
    console.log(`Mongo connected to DB Host: ${connectionDb.connection.host}`);
    server.listen(8000,()=>{
        console.log("listening to port 8000");
    });
};

start();
