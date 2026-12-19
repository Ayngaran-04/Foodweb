# Rescue the Plate 🍽️

> **Surplus food. Shared with purpose.**  
> Turning edible food surplus into nutritious meals, not waste. Connecting donors with verified NGOs.

*A Project Concept by Akshaya • Varshini • Ayngaran • Vishwanth*

---

## 🌟 Overview

**Rescue the Plate** is a real-time surplus food rescue and redistribution platform designed to bridge the gap between food abundance and food insecurity:

- **01 / POST**: Donors (Restaurants, Supermarkets, Households, Event Caterers) log surplus food, portions, and safe expiry window in 15 seconds.
- **02 / MATCH**: Geo-radar alerts nearby verified NGOs based on capacity and urgency.
- **03 / CONFIRM**: NGOs claim allocations with direct fleet pickup or automated volunteer courier dispatch.
- **04 / REDISTRIBUTE**: Safe handover verified via cryptographic QR codes and 4-digit PINs with measured food temperature logs.

---

## 🚀 Key Features

- **Interactive Geo-Radar Map**: Powered by Leaflet with CartoDB Dark Matter tiles, live countdown timers, and pulsing urgency halos for food expiring within 90 minutes.
- **Volunteer Courier Dispatch**: Turn-by-turn mission tracking connecting donor docks directly to community soup kitchens.
- **Chain-of-Custody Handshake**: Interactive QR code generator and 4-digit PIN verification ensuring food integrity and auditability.
- **Impact & Tax ESG Hub**: Calculates landfill diversion (kg), carbon avoidance ($CO_2e$), and generates printable **Section 80G / CSR Schedule VII** charitable transfer certificates with INR (₹) valuations.
- **Essential Launch Suite**: Cookie consent banner, privacy policy, terms of service & food safety charter, partner onboarding modal, custom 404 handler, and sticky mobile CTA.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS v4, Plus Jakarta Sans, JetBrains Mono
- **Mapping**: Leaflet, React-Leaflet, CartoDB Dark Matter
- **Icons & Visuals**: Lucide React, Canvas Confetti, QRCode SVG

---

## 📦 Getting Started

### 1. Clone & Install
```bash
git clone https://github.com/Ayngaran-04/Foodweb.git
cd Foodweb
npm install
```

### 2. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Production Build
```bash
npm run build
```

---

## 📜 Compliance & Safety

- Adheres to **Good Samaritan** food donation protections.
- Mandatory temperature compliance for hot-holding (>60°C) and chilled storage (<4°C).
- Section 80G and CSR Schedule VII documentation support for corporate donors.

*Let's make every plate count.*
