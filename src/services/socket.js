import { io } from "socket.io-client";
import { getAccessToken } from "./api";

let socket = null;

export const connectSocket = () => {
  if (socket?.connected) return socket;
  socket = io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", {
    auth: { token: getAccessToken() },
    withCredentials: true,
    reconnection: true,
  });
  return socket;
};

export const getSocket = () => socket;

export const disconnectSocket = () => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
