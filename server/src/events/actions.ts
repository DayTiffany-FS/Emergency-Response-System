import { Server, Socket } from "socket.io";
import { ActionInput } from "../../../shared-types";
import { incidentState } from "../state";

export function registerActionEvents(io: Server, socket: Socket) {

  socket.on("action-input", (action: ActionInput) => {

    switch (action.type) {
      case "moveResponder": {
        const { id, x, y } = action.payload;
        const r = incidentState.responders.find(r => r.id === id);
        if (r) {
          r.x = x;
          r.y = y;
          r.status = "enroute";
        }
        break;
      }

      case "assignResponder": {
        const { id } = action.payload;
        const r = incidentState.responders.find(r => r.id === id);
        if (r) r.status = "enroute";
        break;
      }

      case "resolveIncident": {
        incidentState.status.resolved = true;
        incidentState.status.active = false;
        break;
      }

      case "addNote": {
        incidentState.status.notes.push(action.payload);
        break;
      }

      case "setSeverity": {
        incidentState.status.severity = action.payload;
        break;
      }

      default:
        console.warn("Unknown action type:", action.type);
    }

    // ✅ ALWAYS update timestamp
    incidentState.timestamp = Date.now();

    // ✅ ALWAYS broadcast updated state
    io.emit("incident-update", incidentState);
  });
}