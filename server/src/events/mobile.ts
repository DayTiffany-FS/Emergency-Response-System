import { Server, Socket } from "socket.io";
import { state } from "../state";

export function registerMobileEvents(io: Server, socket: Socket) {
  socket.on("mobile:updateVehicle", data => {
    const vehicle = state.vehicles.find(v => v.id === data.id);
    if (vehicle) {
      vehicle.status = data.status;
    } else {
      state.vehicles.push(data);
    }
    io.emit("state:sync", state);
  });
}