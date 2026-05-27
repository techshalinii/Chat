import { Server, Socket } from "socket.io";

import {
  SendMessagePayload,
  TypingMessagePayload,
  SeenMessagePayload,
} from "../types/socket.types";


// Store Online Users
const onlineUsers = new Map();


// Chat Socket
const chatSocket = (io: Server) => {
  io.on(
    "connection",
    (socket: Socket) => {
      console.log(
        `User Connected: ${socket.id}`
      );

      // =========================
      // USER ONLINE
      // =========================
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

      // =========================
      // JOIN ROOM
      // =========================
      socket.on(
        "join_room",
        (chatId: string) => {
          socket.join(chatId);

          console.log(
            `Joined Room: ${chatId}`
          );
        }
      );

      // =========================
      // LEAVE ROOM
      // =========================
      socket.on(
        "leave_room",
        (chatId: string) => {
          socket.leave(chatId);

          console.log(
            `Left Room: ${chatId}`
          );
        }
      );

      // =========================
      // SEND MESSAGE
      // =========================
      socket.on(
        "send_message",
        (
          data: SendMessagePayload
        ) => {
          io.to(
            data.chatId
          ).emit(
            "receive_message",
            data
          );
        }
      );

      // =========================
      // TYPING
      // =========================
      socket.on(
        "typing",
        (
          data: TypingMessagePayload
        ) => {
          socket
            .to(data.chatId)
            .emit(
              "user_typing",
              data
            );
        }
      );

      // =========================
      // STOP TYPING
      // =========================
      socket.on(
        "stop_typing",
        (
          data: TypingMessagePayload
        ) => {
          socket
            .to(data.chatId)
            .emit(
              "user_stop_typing",
              data
            );
        }
      );

      // =========================
      // MESSAGE SEEN
      // =========================
      socket.on(
        "message_seen",
        (
          data: SeenMessagePayload
        ) => {
          socket
            .to(data.chatId)
            .emit(
              "message_seen_update",
              data
            );
        }
      );

      // =========================
      // DISCONNECT
      // =========================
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


export default chatSocket;