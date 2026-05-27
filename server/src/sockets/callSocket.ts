import { Server, Socket } from "socket.io";

import {
  getOnlineUsers,
} from "./onlineSocket";


// Call Socket
const callSocket = (
  io: Server,
  socket: Socket
) => {

  // =========================
  // START CALL
  // =========================
  socket.on(
    "call_user",
    (data) => {

      const {
        callerId,
        receiverId,
        callType,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      // Receiver socket
      const receiverSocketId =
        onlineUsers.get(
          receiverId
        );

      // If receiver online
      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "incoming_call",
          {
            callerId,
            receiverId,
            callType,
          }
        );
      }
    }
  );


  // =========================
  // ACCEPT CALL
  // =========================
  socket.on(
    "accept_call",
    (data) => {

      const {
        callerId,
        receiverId,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const callerSocketId =
        onlineUsers.get(
          callerId
        );

      if (callerSocketId) {

        io.to(
          callerSocketId
        ).emit(
          "call_accepted",
          {
            receiverId,
          }
        );
      }
    }
  );


  // =========================
  // REJECT CALL
  // =========================
  socket.on(
    "reject_call",
    (data) => {

      const {
        callerId,
        receiverId,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const callerSocketId =
        onlineUsers.get(
          callerId
        );

      if (callerSocketId) {

        io.to(
          callerSocketId
        ).emit(
          "call_rejected",
          {
            receiverId,
          }
        );
      }
    }
  );


  // =========================
  // END CALL
  // =========================
  socket.on(
    "end_call",
    (data) => {

      const {
        callerId,
        receiverId,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const receiverSocketId =
        onlineUsers.get(
          receiverId
        );

      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "call_ended",
          {
            callerId,
          }
        );
      }
    }
  );


  // =========================
  // WEBRTC OFFER
  // =========================
  socket.on(
    "webrtc_offer",
    (data) => {

      const {
        receiverId,
        offer,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const receiverSocketId =
        onlineUsers.get(
          receiverId
        );

      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "webrtc_offer",
          data
        );
      }
    }
  );


  // =========================
  // WEBRTC ANSWER
  // =========================
  socket.on(
    "webrtc_answer",
    (data) => {

      const {
        receiverId,
        answer,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const receiverSocketId =
        onlineUsers.get(
          receiverId
        );

      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "webrtc_answer",
          data
        );
      }
    }
  );


  // =========================
  // ICE CANDIDATE
  // =========================
  socket.on(
    "ice_candidate",
    (data) => {

      const {
        receiverId,
        candidate,
      } = data;

      const onlineUsers =
        getOnlineUsers();

      const receiverSocketId =
        onlineUsers.get(
          receiverId
        );

      if (receiverSocketId) {

        io.to(
          receiverSocketId
        ).emit(
          "ice_candidate",
          data
        );
      }
    }
  );
};


export default callSocket;