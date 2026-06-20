# CausalFunnel User Analytics Application

A full-stack user analytics application that tracks user interactions (page views and click events) on a webpage, stores them in MongoDB, and presents them on a Next.js dashboard with session tracking and click heatmaps.

---

## Tech Stack

- **Client Tracking Script**: Vanilla JavaScript (auto-initializing IIFE)
- **Backend API**: Node.js + Express
- **Database**: MongoDB
- **Dashboard**: React + Next.js (App Router, custom Vanilla CSS styling)

---

## Features

1. **Session-based Tracking**: Generates and persists a unique `session_id` in the user's browser (`localStorage`).
2. **Page Views & Clicks**: Automatically tracks page views and records exact mouse click coordinate offsets.
3. **Responsive Dashboard**: Displays total session statistics, live timelines of user paths (User Journey), and a visual representation of user clicks (Click Heatmap) on page targets.
4. **Clean Heatmap Normalization**: Groups clicks under primary URLs (ignoring hash fragment scrolls) and scales them based on relative viewport dimensions to draw clean, glow-effect heatmap coordinates.

---

## Setup & Running the Application

### 1. Database (MongoDB)
Ensure Docker is installed and running, then start MongoDB:
```bash
docker run -d --name causalfunnel-mongo -p 27017:27017 mongo:7
```

### 2. Backend Server
Navigate to the `server` directory, install dependencies, and start the development server:
```bash
cd server
npm install
npm run dev
```
The server will run on `http://localhost:3001` (configured via `.env`).

### 3. Analytics Dashboard
Navigate to the `dashboard` directory, install dependencies, and start the development server:
```bash
cd dashboard
npm install
npm run dev
```
The dashboard will run on `http://localhost:3000`.

### 4. Demo Tracking Page
To launch the demo page:
```bash
cd tracker
npx -y serve .
```
Open the served port (e.g., `http://localhost:41095/demo.html`) in your browser to start tracking interactions.

---

## API Endpoints

- `POST /api/events` - Receives tracked event data (single or batched array).
- `GET /api/sessions` - Returns all unique sessions, event counts, page views, click counts, and last activity timestamps.
- `GET /api/sessions/:sessionId/events` - Lists all events for a specific session ordered chronologically.
- `GET /api/heatmap?url=<pageUrl>` - Fetches click coordinate data for a specific page.
- `GET /api/pages` - Lists distinct tracked page URLs.
- `GET /health` - Health check.

---

## Assumptions & Trade-offs

1. **localStorage for Session Tracking**: Used instead of cookies to avoid cross-origin cookie restrictions during local multi-port development. 
2. **Hash Stripping**: Stripped hash routes (`#products`, etc.) from the logged page URL to aggregate click points accurately for page-level heatmaps, rather than splitting one page into multiple fragmented heatmaps.
3. **Batching**: Tracker batches events using a 800ms buffer window and flushes on window unload to prevent performance degradation from frequent network requests.
