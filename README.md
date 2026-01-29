# Emergency Response Real-Time Dispatch System

## Project Description

### What problem does your system solve or what experience does it create?
This project implements a **real-time emergency response and dispatch system** where incidents, response units, and system status are synchronized across multiple devices. It simulates how modern emergency operations centers coordinate responders using connected mobile devices, live dashboards, and administrative control panels.

The system creates an experience focused on **speed, accuracy, and shared situational awareness**. Actions taken by dispatchers or responders are reflected instantly across all interfaces, reducing ambiguity and enabling coordinated decision-making in time-critical scenarios.

---

### Who would use this system and in what context?
- **Dispatchers** using the web interface to create, assign, and resolve incidents
- **First responders** using mobile devices to receive assignments and send actions
- **Command staff / supervisors** using a tablet dashboard to monitor live system status

This system would be used in **emergency operations centers**, training simulations, or as a prototype for real-world response coordination tools.

---

### What makes your approach unique or interesting?
- Real-time synchronization of incidents and units across **three specialized interfaces**
- Clear role separation between dispatcher, responder, and supervisor devices
- Live dispatch and resolution flow modeled after real emergency systems
- Architecture designed around **shared state and instant feedback**
- Multi-device UX that mirrors professional command-and-control software

---

## Architecture Overview

### How do the three interfaces work together?

1. **Responder Mobile App (React Native)**  
   Used by first responders to receive assignments and send live actions back to the system.

2. **Command Dashboard (React Native)**  
   Displays live incident status, unit availability, and system health for supervisors.

3. **Dispatcher Admin Interface (React + Vite)**  
   Allows dispatchers to create incidents, assign units, resolve situations, and manage system state.

All three interfaces connect to the same real-time backend and remain synchronized.

---

### What is the data flow between components?


- Clients emit **dispatch, resolve, and action events**
- Server validates and updates shared state
- Server broadcasts updates to all connected clients
- All UIs update instantly from the same source of truth

---

### What are the key real-time interactions?
- Incident creation, assignment, and resolution
- Unit dispatch and status updates
- Live dashboard synchronization
- Real-time feedback across all connected devices

---

## Technical Implementation

### Key technologies and libraries used

**Frontend**
- React Native (mobile + dashboard)
- React + Vite (web admin)
- TypeScript
- Socket.IO client

**Backend**
- Node.js + Express
- Socket.IO (WebSocket communication)
- TypeScript (ESM modules)

**Shared**
- Shared TypeScript types across all applications
- Event-based real-time architecture

---

### Notable features or technical challenges solved
- Real-time synchronization across multiple devices
- Shared type safety between frontend and backend
- Incident lifecycle modeling (create → dispatch → resolve)
- Role-based interface design
- ESM + TypeScript monorepo configuration

---

### Creative solutions or innovative approaches
- Modeled after real emergency dispatch workflows
- Devices treated as **specialized roles**, not duplicate UIs
- Centralized state with event broadcasting
- UI patterns inspired by professional command centers

---

## Setup Instructions

### Prerequisites and dependencies
- Node.js v20 LTS or later
- npm or pnpm
- Git
- iOS/Android simulator or physical device for React Native

---

### 1. Clone the repository

bash
git clone (https://github.com/DayTiffany-FS/Emergency-Response-System.git)
cd <project-root>

### 2. Install dependencies

npm install

### 3. Build shared types

cd shared-types 
npm run build

### 4. Start the backend server

cd server
npm run dev

### 5. Run web dispatcher interface

cd web
npm run dev

open in browser: http://localhost:5173

### 6. Run mobile/dashboard apps

cd mobile-controls
npx expo start
press i to launch simulator

cd tablet-cluster
npx expo start
press shift+i to choose tablet for simulator to run
