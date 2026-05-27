import { Server, Socket } from "socket.io";

import {
  NotificationPayload,
} from "../types/socket.types";

import {
  getOnlineUsers,
} from "./onlineSocket";


// Notification Socket
const notificationSocket = (
  io: Server,
  socket: Socket
) => {

  // =========================
  // SEND NOTIFICATION
  // =========================
  socket.on(
    "send_notification",
    (
      notification: NotificationPayload
    ) => {

      const onlineUsers =
        getOnlineUsers();

      // Get receiver socket id
      const receiverSocketId =
        onlineUsers.get(
          notification.receiverId
        );

      // If receiver online
      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "receive_notification",
          notification
        );
      }
    }
  );


  // =========================
  // MARK NOTIFICATION READ
  // =========================
  socket.on(
    "notification_read",
    (
      notificationId: string
    ) => {

      socket.emit(
        "notification_read_success",
        {
          notificationId,
        }
      );
    }
  );
};


export default notificationSocket;