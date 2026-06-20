# CausalFunnel User Analytics Application

A full-stack user analytics application that tracks user interactions (page views and click events) on a webpage, stores them in MongoDB, and presents them on a Next.js dashboard with session tracking and click heatmaps.

---

## 🚀 Live Demo & Testing

- **Live Dashboard**: [https://causalfunnel-assignment-1.onrender.com](https://causalfunnel-assignment-1.onrender.com)
- **Live Backend API**: [https://causalfunnel-assignment-se46.onrender.com/health](https://causalfunnel-assignment-se46.onrender.com/health)
- **Preview video**: [https://drive.google.com/file/d/162b1ga_YLDbskHAylDHYyQurycGJaUBj/view)

### How to Test as an Evaluator
You can test the tracking capabilities completely live without running any local servers.

**Option 1: The Demo Page**
Simply open the `tracker/demo.html` file in your browser. It has been pre-configured to pipe events directly to the live production database. Click around the page and watch the events appear instantly on the live Dashboard.

**Option 2: Embed the Tracker Anywhere**
Copy and paste the snippet below into the `<head>` or `<body>` of *any* HTML page. Any clicks or page views on that page will immediately be sent to the live backend and visualized on the Dashboard.

```html
<script src="https://cdn.jsdelivr.net/gh/singhaditya73/CausalFunnel-assignment@main/tracker/tracker.js" data-api="https://causalfunnel-assignment-se46.onrender.com/api/events"></script>
```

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

## Setup & Local Development

While the application is fully deployed to Render, you can also run it locally.

### 1. Database (MongoDB)
The backend requires a MongoDB connection string. You can use a local Docker instance or a MongoDB Atlas cloud URI.
Create a `.env` file in the `server` directory:
```env
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0...
PORT=3001
```

### 2. Backend Server
Navigate to the `server` directory, install dependencies, and start the development server:
```bash
cd server
npm install
npm run dev
```

### 3. Analytics Dashboard
The frontend requires the API URL. Create a `.env.local` file in the `dashboard` directory:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```
*(Note: In production, this is set to the Render backend URL).*

Start the dashboard:
```bash
cd dashboard
npm install
npm run dev
```

### 4. Demo Tracking Page
To launch the demo page:
```bash
cd tracker
npx -y serve .
```
Open the served port in your browser to start tracking interactions.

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
