import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';

import {
  IncidentState,
  ActionInput,
  ClientType
} from '../../shared-types/index.js';

const app = express();
const server = createServer(app);

app.use(cors());

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

/* Incident State (Authoritative) */
let incidentState: IncidentState = {
  responders: [
    {
      id: 'responder-1',
      role: 'medic',
      x: 50,
      y: 50,
      status: 'idle'
    }
  ],
  resources: {
    ambulances: 3,
    fireTrucks: 2,
    policeUnits: 4
  },
  status: {
    severity: 2,
    active: true,
    resolved: false,
    notes: []
  },
  environment: {
    weather: 'clear',
    hazards: [],
    alerts: []
  },
  timestamp: Date.now()
};

/* Client Tracking */
interface ConnectedClients {
  [key: string]: number;
}

const connectedClients: ConnectedClients = {
  mobile: 0,
  tablet: 0,
  web: 0,
  test: 0
};

declare module 'socket.io' {
  interface Socket {
    clientType?: ClientType;
  }
}

/* Socket Handling */
io.on('connection', (socket) => {
  console.log('Client connected:', socket.id);

  socket.emit('incident-update', incidentState);

  socket.on('register-client', (clientType: ClientType) => {
    socket.clientType = clientType;
    connectedClients[clientType]++;
    console.log(`${clientType} connected`);
  });

  socket.on('disconnect', () => {
    if (socket.clientType) {
      connectedClients[socket.clientType]--;
      console.log(`${socket.clientType} disconnected`);
    }
  });

  socket.on('action-input', (action: ActionInput) => {
    switch (action.type) {
      case 'moveResponder': {
        const { id, x, y } = action.payload as {
          id: string;
          x: number;
          y: number;
        };

        const r = incidentState.responders.find(r => r.id === id);
        if (r) {
          r.x = x;
          r.y = y;
          r.status = 'enroute';
        }
        break;
      }

      case 'assignResponder': {
        const { id } = action.payload as { id: string };
        const r = incidentState.responders.find(r => r.id === id);
        if (r) r.status = 'enroute';
        break;
      }

      case 'resolveIncident': {
        incidentState.status.resolved = true;
        incidentState.status.active = false;
        break;
      }

      case 'addNote': {
        const note = action.payload as string;
        incidentState.status.notes.push(note);
        break;
      }

      case 'setSeverity': {
        incidentState.status.severity = action.payload as 1 | 2 | 3 | 4 | 5;
        break;
      }
    }

    incidentState.timestamp = Date.now();
    io.emit('incident-update', incidentState);
  });
});

/* Simulation Loop (1 FPS) */
setInterval(() => {
  updateIncidentSimulation();
  io.emit('incident-update', incidentState);
}, 1000);

function updateIncidentSimulation() {
  incidentState.responders.forEach(r => {
    if (r.status === 'enroute') {
      r.x += Math.random();
      r.y += Math.random();
    }
  });

  if (incidentState.status.active && !incidentState.status.resolved) {
    if (
      Math.random() < 0.01 &&
      !incidentState.environment.alerts.includes('Situation escalating')
    ) {
      incidentState.environment.alerts.push('Situation escalating');
    }
  }

  incidentState.timestamp = Date.now();
}

/* Server Startup */
const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`🚨 Emergency Response Server running on port ${PORT}`);
  console.log('Waiting for clients to connect...');
});