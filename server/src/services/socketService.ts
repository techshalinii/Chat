import { Server, Socket } from "socket.io";


// Store Online Users
const onlineUsers = new Map();


// Socket Service
const socketService = (io: Server) => {
  io.on(
    "connection",
    (socket: Socket) => {
      console.log(
        `User Connected: ${socket.id}`
      );

      // User Online
      socket.on(
        "user_online",
        (userId: string) => {
          onlineUsers.set(
            userId,
            socket.id
          );

          io.emit(
            "online_users",
            Array.from(
              onlineUsers.keys()
            )
          );
        }
      );

      // Join Chat Room
      socket.on(
        "join_room",
        (chatId: string) => {
          socket.join(chatId);

          console.log(
            `Joined Room: ${chatId}`
          );
        }
      );

      // Leave Chat Room
      socket.on(
        "leave_room",
        (chatId: string) => {
          socket.leave(chatId);

          console.log(
            `Left Room: ${chatId}`
          );
        }
      );

      // Send Message
      socket.on(
        "send_message",
        (messageData) => {
          io.to(
            messageData.chatId
          ).emit(
            "receive_message",
            messageData
          );
        }
      );

      // Typing Indicator
      socket.on(
        "typing",
        (data) => {
          socket
            .to(data.chatId)
            .emit(
              "user_typing",
              data
            );
        }
      );

      // Stop Typing
      socket.on(
        "stop_typing",
        (data) => {
          socket
            .to(data.chatId)
            .emit(
              "user_stop_typing",
              data
            );
        }
      );

      // Seen Message
      socket.on(
        "message_seen",
        (data) => {
          socket
            .to(data.chatId)
            .emit(
              "message_seen_update",
              data
            );
        }
      );

      // Incoming Notification
      socket.on(
        "send_notification",
        (notification) => {
          const receiverSocketId =
            onlineUsers.get(
              notification.receiverId
            );

          if (
            receiverSocketId
          ) {
            io.to(
              receiverSocketId
            ).emit(
              "receive_notification",
              notification
            );
          }
        }
      );

      // Disconnect
      socket.on(
        "disconnect",
        () => {
          console.log(
            `User Disconnected: ${socket.id}`
          );

          // Remove offline user
          for (const [
            userId,
            socketId,
          ] of onlineUsers.entries()) {
            if (
              socketId === socket.id
            ) {
              onlineUsers.delete(
                userId
              );

              break;
            }
          }

          io.emit(
            "online_users",
            Array.from(
              onlineUsers.keys()
            )
          );
        }
      );
    }
  );
};


export default socketService;