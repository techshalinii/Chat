import { Server, Socket } from "socket.io";


// Store Online Users
const onlineUsers = new Map<
  string,
  string
>();


// Online Users Socket
const onlineSocket = (
  io: Server,
  socket: Socket
) => {

  // =========================
  // USER ONLINE
  // =========================
  socket.on(
    "user_online",
    (userId: string) => {

      // Save userId + socketId
      onlineUsers.set(
        userId,
        socket.id
      );

      console.log(
        `User Online: ${userId}`
      );

      // Emit online users
      io.emit(
        "online_users",
        Array.from(
          onlineUsers.keys()
        )
      );
    }
  );


  // =========================
  // GET ONLINE USERS
  // =========================
  socket.on(
    "get_online_users",
    () => {
      socket.emit(
        "online_users",
        Array.from(
          onlineUsers.keys()
        )
      );
    }
  );


  // =========================
  // USER DISCONNECT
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

      // Emit updated online users
      io.emit(
        "online_users",
        Array.from(
          onlineUsers.keys()
        )
      );
    }
  );
};


// Export Online Users Map
export const getOnlineUsers =
  () => {
    return onlineUsers;
  };


export default onlineSocket;