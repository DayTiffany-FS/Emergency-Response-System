import { Server, Socket } from "socket.io";
import { state } from "../state";

export function registerTabletEvents(io: Server, socket: Socket) {
  socket.on("tablet:updateIncident", incident => {
    state.incidents.push(incident);
    state.systemMetrics.activeIncidents = state.incidents.length;
    io.emit("state:sync", state);
  });
}