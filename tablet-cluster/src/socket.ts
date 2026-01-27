import { io, Socket } from "socket.io-client";
import { ClientType, IncidentState, ActionInput } from "../../shared-types";

// ---- CONFIG ---- //
const SERVER_URL = "http://localhost:3001"; // 
const CLIENT_TYPE: ClientType = "tablet";

// ---- SOCKET INSTANCE ---- //
export const socket: Socket = io(SERVER_URL);

// ---- EVENT HANDLERS ---- //
socket.on("connect", () => {
  console.log(`[${CLIENT_TYPE}] Connected to server:`, socket.id);

  // Register this client type
  socket.emit("register-client", CLIENT_TYPE);
});

socket.on("disconnect", () => {
  console.log(`[${CLIENT_TYPE}] Disconnected from server`);
});

// Listen for updates from server
export const onIncidentUpdate = (callback: (state: IncidentState) => void) => {
  socket.on("incident-update", callback);
};

// Send actions to server
export const sendAction = (action: ActionInput) => {
  socket.emit("action-input", action);
};
