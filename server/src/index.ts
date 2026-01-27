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

const io = new Server(server, {
  cors: { origin: "*" }
});

const connectedClients = {
  mobile: 0,
  tablet: 0,
  web: 0,
  test: 0
};

io.on("connection", socket => {
  console.log("Client connected");

  // Send initial state
  socket.emit("incident-update", incidentState);

  // Send initial metrics (FIXED)
  socket.emit("metrics-update", {
    connectedDevices: connectedClients,
    serverUptime: process.uptime(),
    activeIncidents: incidentState.responders.filter(r => r.status !== "idle").length,
    resolvedIncidents: incidentState.responders.filter(r => r.status === "idle").length,
    lastUpdate: Date.now()
  });

  socket.on("register-client", (type: ClientType) => {
    connectedClients[type]++;
    socket.data.clientType = type;

    // Update metrics when a client connects
    io.emit("metrics-update", {
      connectedDevices: connectedClients,
      serverUptime: process.uptime(),
      activeIncidents: incidentState.responders.filter(r => r.status !== "idle").length,
      resolvedIncidents: incidentState.responders.filter(r => r.status === "idle").length,
      lastUpdate: Date.now()
    });
  });

  socket.on("disconnect", () => {
    if (socket.data.clientType) {
      connectedClients[socket.data.clientType]--;
    }

    // Update metrics when a client disconnects
    io.emit("metrics-update", {
      connectedDevices: connectedClients,
      serverUptime: process.uptime(),
      activeIncidents: incidentState.responders.filter(r => r.status !== "idle").length,
      resolvedIncidents: incidentState.responders.filter(r => r.status === "idle").length,
      lastUpdate: Date.now()
    });
  });

  registerActionEvents(io, socket);
});

// Simulation loop (1 FPS)
setInterval(() => {
  runSimulation();

  io.emit("incident-update", incidentState);

  io.emit("metrics-update", {
    connectedDevices: connectedClients,
    serverUptime: process.uptime(),
    activeIncidents: incidentState.responders.filter(r => r.status !== "idle").length,
    resolvedIncidents: incidentState.responders.filter(r => r.status === "idle").length,
    lastUpdate: Date.now()
  });
}, 1000);

server.listen(3001, () => {
  console.log("🚨 Emergency Response Server running on port 3001");
});