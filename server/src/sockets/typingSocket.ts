import { Server, Socket } from "socket.io";

import {
  TypingMessagePayload,
} from "../types/message.types";


// Typing Socket
const typingSocket = (
  io: Server,
  socket: Socket
) => {

  // =========================
  // USER TYPING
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
          {
            chatId:
              data.chatId,

            username:
              data.username,
          }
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
          {
            chatId:
              data.chatId,

            username:
              data.username,
          }
        );
    }
  );
};


export default typingSocket;