const dotenv = require('dotenv');
dotenv.config();

const cors = require('cors');
const cookieParser = require('cookie-parser');
const express = require('express');
const authRoutes = require("../routes/auth.routes.js");
const messageRoutes = require("../routes/message.routes.js");
const connectDb = require("../lib/connectDb.js");
const userRoutes = require("../routes/user.routes.js"); 

// Import the integrated app and server from socket.js
const { app, server } = require("../socket/socket.js");

// Middleware and routes should be applied to the 'app' from socket.js
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true 
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoutes);
app.use("/api/users", userRoutes);

// Use the 'server' from socket.js to listen, not app.listen()
server.listen(process.env.PORT, () => {
  console.log(`Server is running on http://localhost:${process.env.PORT}`);
  connectDb();
});