export const SOCKET_EVENTS = {
  // Connection
  CONNECT: "connect",
  DISCONNECT: "disconnect",

  // Chat
  JOIN_ROOM: "joinRoom",
  LEAVE_ROOM: "leaveRoom",
  SEND_MESSAGE: "sendMessage",
  RECEIVE_MESSAGE: "receiveMessage",

  // Typing
  USER_TYPING: "userTyping",
  USER_STOP_TYPING: "userStopTyping",

  // Online Status
  USER_ONLINE: "userOnline",
  USER_OFFLINE: "userOffline",

  // Messages
  MESSAGE_SEEN: "messageSeen",
  MESSAGE_DELIVERED: "messageDelivered",
} as const;
