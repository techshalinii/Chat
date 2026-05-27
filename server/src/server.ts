import dotenv from "dotenv";

dotenv.config();

import http from "http";

import { Server } from "socket.io";

import app from "./app";

import connectDB from "./config/db";


// Socket Files
import chatSocket from "./sockets/chatSocket";

import typingSocket from "./sockets/typingSocket";

import onlineSocket from "./sockets/onlineSocket";

import notificationSocket from "./sockets/notificationSocket";

import callSocket from "./sockets/callSocket";


// Utils
import {
  logSuccess,
  logError,
} from "./utils/logger";


// =========================
// CONNECT DATABASE
// =========================
connectDB();


// =========================
// CREATE HTTP SERVER
// =========================
const server =
  http.createServer(app);


// =========================
// SOCKET.IO SERVER
// =========================
const io = new Server(server, {
  cors: {
    origin:
      process.env.CLIENT_URL,

    methods: [
      "GET",
      "POST",
    ],

    credentials: true,
  },
});


// =========================
// SOCKET CONNECTION
// =========================
io.on(
  "connection",
  (socket) => {

    logSuccess(
      `Socket Connected: ${socket.id}`
    );

    // Online Users
    onlineSocket(
      io,
      socket
    );

    // Typing Events
    typingSocket(
      io,
      socket
    );

    // Notifications
    notificationSocket(
      io,
      socket
    );

    // Calls
    callSocket(
      io,
      socket
    );

    // Chat Events
    chatSocket(io);

    // Disconnect
    socket.on(
      "disconnect",
      () => {

        logError(
          `Socket Disconnected: ${socket.id}`
        );

      }
    );

  }
);


// =========================
// START SERVER
// =========================
const PORT =
  process.env.PORT || 5000;


server.listen(PORT, () => {

  logSuccess(
    `🚀 Server running on port ${PORT}`
  );

});