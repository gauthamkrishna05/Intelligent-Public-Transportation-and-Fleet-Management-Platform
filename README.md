# Intelligent Public Transportation and Fleet Management Platform

A clean, modern, dashboard-style static web prototype created as a technical assignment for **Git** and **Docker** demonstration.

---

## 📌 Project Description

The **Intelligent Public Transportation and Fleet Management Platform** (SmartTransit OS) is a centralized web portal designed for public transit authorities and commercial fleet operators. It enables real-time tracking, route scheduling, driver coordination, vehicle maintenance logging, and commuter service monitoring.

This project serves as a complete static web application prototype for practicing version control with **Git** and containerized deployment using **Docker**.

---

## 🎯 Objectives

- Provide a realistic, interactive user interface for urban transportation operations.
- Demonstrate clean, semantic HTML5 structure, modern responsive CSS layout engineering, and modular JavaScript functionality without external framework bloat.
- Prepare a clean VS Code project structure ready for version control (Git) and container hosting (Docker/Nginx).

---

## ✨ Features

- **Dashboard-Style Header & Navigation**: Responsive sticky navigation bar with a mobile hamburger toggle.
- **Hero Section**: Includes platform description, interactive call-to-action buttons ("View Fleet" and "Track Routes"), and a CSS/SVG telemetry control graphic.
- **Animated Statistics Counters**: Live JavaScript counters displaying operational metrics (120+ Active Buses, 45+ Configured Routes, 180+ Drivers, 25K+ Daily Passengers).
- **Fleet Management Core**: Feature cards for Vehicle Management, Fleet Maintenance, Driver Management, and Fuel & Energy Monitoring.
- **Route Schedule Table**: Detailed table featuring routes, origins, destinations, distances, durations, and color-coded status badges (*Active*, *Delayed*, *Completed*).
- **Live Fleet Monitoring Dashboard**: Simulated vehicle telemetry cards with an interactive "Simulate Telemetry Refresh" button.
- **Smart Transportation Capabilities**: Overview cards highlighting real-time GPS tracking, dynamic route optimization, predictive maintenance, and passenger information.
- **4-Step Workflow**: Timeline layout explaining system onboarding (*Register Vehicles ➔ Assign Drivers & Routes ➔ Monitor Fleet ➔ Analyze Performance*).
- **Contact & Inquiry Form**: Interactive contact form with JavaScript submission confirmation.
- **Footer**: Includes copyright line with dynamic year update and quick navigation links.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic web architecture (`<header>`, `<nav>`, `<main>`, `<section>`, `<table>`, `<footer>`).
- **CSS3**: Modern CSS variables, CSS Grid, Flexbox, media queries for mobile responsiveness, and custom animations (No Bootstrap or Tailwind).
- **Vanilla JavaScript (ES6)**: DOM manipulation, IntersectionObserver for animated counters, event handlers, simulated telemetry refresh, and modal/alert popups.

---

## 📁 Folder Structure

```text
TransportationFleetDockerAssignment/
│
├── app/
│   ├── index.html       # Main HTML5 page with all 11 homepage sections
│   ├── style.css        # Custom CSS styling (Blue, White, Dark Navy, Green accents)
│   └── script.js        # Interactive JS (counters, smooth scroll, telemetry update)
│
└── README.md            # Project documentation and setup guide
```

---

## 🚀 How to Run the Website Locally

No database or backend server installation is required.

### Method 1: Direct Browser Access
1. Download or clone this repository.
2. Navigate to `TransportationFleetDockerAssignment/app/`.
3. Double-click `index.html` to open it in any web browser (Chrome, Firefox, Edge, Safari).

### Method 2: VS Code Live Server Extension (Recommended)
1. Open VS Code.
2. Select **File -> Open Folder...** and choose `TransportationFleetDockerAssignment`.
3. Right-click `app/index.html` and click **"Open with Live Server"**.

### Method 3: Python Built-in HTTP Server
Run a quick local web server from your shell:

```bash
cd TransportationFleetDockerAssignment/app
python -m http.server 8080
```
Then navigate to `http://localhost:8080` in your web browser.

---

## 🔮 Future Enhancements (Post Git & Docker Setup)

- **Docker Containerization**: Wrap the `/app` static assets inside an official `nginx:alpine` Docker container.
- **Docker Compose**: Orchestrate the static container alongside a reverse proxy or analytics sidecar.
- **Backend API Integration**: Connect live WebSocket endpoints or REST APIs for actual GPS vehicle coordinates.
- **Interactive GIS Map**: Integrate Leaflet.js or Mapbox for real-time map rendering.

---

## 📄 License & Copyright

© 2026 Intelligent Public Transportation and Fleet Management Platform. All rights reserved.  
Developed for Academic & Technical Assignment Demonstration.
