import { Socket } from "socket.io-client";
import { SOCKET_EVENTS } from "@/constants/socketEvents";

export const setupSocketListeners = (socket: Socket) => {
  socket.on(SOCKET_EVENTS.CONNECT, () => {
    console.log("Connected to socket server");
  });

  socket.on(SOCKET_EVENTS.DISCONNECT, () => {
    console.log("Disconnected from socket server");
  });

  socket.on(SOCKET_EVENTS.RECEIVE_MESSAGE, (message) => {
    console.log("Received message:", message);
  });

  socket.on(SOCKET_EVENTS.USER_TYPING, (data) => {
    console.log("User typing:", data);
  });
};

export const emitJoinRoom = (socket: Socket, chatId: string) => {
  socket.emit(SOCKET_EVENTS.JOIN_ROOM, { chatId });
};

export const emitSendMessage = (socket: Socket, message: any) => {
  socket.emit(SOCKET_EVENTS.SEND_MESSAGE, message);
};
