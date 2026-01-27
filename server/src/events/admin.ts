import { Server, Socket } from "socket.io";
import { state } from "../state";

export function registerAdminEvents(io: Server, socket: Socket) {
  socket.on("admin:updateSettings", data => {
    state.speedLimit = data.speedLimit;
    io.emit("state:sync", state);
  });
}