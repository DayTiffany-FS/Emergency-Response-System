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

// Track connected clients
const connectedClients: Record<ClientType, number> = {
  mobile: 0,
  tablet: 0,
  web: 0,
  test: 0
};

// ============================
// Helper: Build dashboard payload
// ============================
function buildClientPayload() {
  return {
    incidents: incidentState.responders?.map(r => ({
      id: r.id,
      role: r.role,
      status: r.status,
      x: r.x,
      y: r.y
    })) || [], // fallback to empty array
    resources: incidentState.resources || {},
    metrics: {
      connectedDevices: connectedClients,
      serverUptime: process.uptime(),
      activeIncidents: incidentState.responders?.filter(r => r.status !== "idle").length || 0,
      resolvedIncidents: incidentState.responders?.filter(r => r.status === "idle").length || 0,
      lastUpdate: Date.now()
    },
    timestamp: Date.now()
  };
}

// ============================
// Socket.IO connections
// ============================
io.on("connection", socket => {
  console.log("Client connected");

  // Send initial dashboard + metrics
  socket.emit("dashboard-update", buildClientPayload());
  socket.emit("metrics-update", buildClientPayload().metrics);

  // Register client type
  socket.on("register-client", (type: ClientType) => {
    connectedClients[type]++;
    socket.data.clientType = type;
    console.log(`Client registered: ${type}`);

    // Broadcast updated metrics to all clients
    io.emit("metrics-update", buildClientPayload().metrics);
  });

  // Disconnect
  socket.on("disconnect", () => {
    if (socket.data.clientType) {
      connectedClients[socket.data.clientType]--;
    }
    io.emit("metrics-update", buildClientPayload().metrics);
    console.log("Client disconnected");
  });

  // Register action events (assign, move, resolve, notes, etc.)
  registerActionEvents(io, socket);
});

// ============================
// Simulation loop (1 FPS)
// ============================
setInterval(() => {
  runSimulation();

  // Emit dashboard + metrics updates
  io.emit("dashboard-update", buildClientPayload());
  io.emit("metrics-update", buildClientPayload().metrics);
}, 1000);

// ============================
// Start server
// ============================
server.listen(3001, () => {
  console.log("🚨 Emergency Response Server running on port 3001");
});