import express from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import { incidentState } from "./state";
import { registerActionEvents } from "./events/actions";
import { runSimulation } from "./simulation";
import { ClientType } from "../../shared-types";

const app = express();
const server = createServer(app);

app.use(cors());

const io = new Server(server, { cors: { origin: "*" } });

const connectedClients = { mobile: 0, tablet: 0, web: 0, test: 0 };

io.on("connection", socket => {
  socket.emit("incident-update", incidentState);

  socket.on("register-client", (type: ClientType) => {
    connectedClients[type]++;
    socket.data.clientType = type;
  });

  socket.on("disconnect", () => {
    if (socket.data.clientType) connectedClients[socket.data.clientType]--;
  });

  registerActionEvents(io, socket);
});

setInterval(() => {
  runSimulation();
  io.emit("incident-update", incidentState);
}, 1000);

// /* Simulation Loop (1 FPS) */
// setInterval(() => {
//   runSimulation();

//   // TEMP DEBUG (remove later)
//   console.log(
//     "SIM TICK:",
//     incidentState.responders[0].x.toFixed(2),
//     incidentState.responders[0].y.toFixed(2)
//   );

//   io.emit('incident-update', incidentState);
// }, 1000);

server.listen(3001, () => {
  console.log("🚨 Emergency Response Server running on port 3001");
});