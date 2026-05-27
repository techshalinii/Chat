import { Server } from "socket.io";
import { Server as HTTPServer } from "http";

const setupSocket = (server: HTTPServer) => {
  const io = new Server(server, {
    cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST"],
      credentials: true,
    },
  });

  io.on("connection", (socket) => {
    console.log(`User Connected: ${socket.id}`);

    // Join chat room
    socket.on("join_room", (roomId: string) => {
      socket.join(roomId);
      console.log(`User joined room: ${roomId}`);
    });

    // Leave room
    socket.on("leave_room", (roomId: string) => {
      socket.leave(roomId);
      console.log(`User left room: ${roomId}`);
    });

    // Send message
    socket.on("send_message", (data) => {
      io.to(data.roomId).emit("receive_message", data);
    });

    // Typing indicator
    socket.on("typing", (data) => {
      socket.to(data.roomId).emit("user_typing", data);
    });

    // Stop typing
    socket.on("stop_typing", (data) => {
      socket.to(data.roomId).emit("user_stop_typing", data);
    });

    // Seen message
    socket.on("message_seen", (data) => {
      socket.to(data.roomId).emit("message_seen_update", data);
    });

    // Disconnect
    socket.on("disconnect", () => {
      console.log(`User Disconnected: ${socket.id}`);
    });
  });
};

export default setupSocket;