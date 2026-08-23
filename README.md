# ✈️ TripWise AI — Dynamic Full-Stack AI Travel Planner

**TripWise AI** is a production-quality, full-stack AI-powered travel planning web application built with **React**, **Vite**, **Tailwind CSS**, **Node.js**, **Express**, **MongoDB**, **Google Gemini 2.5 Flash AI**, and **Pexels REST API**.

---

## 🌟 Key Features

- 🧠 **Dynamic AI Itinerary Generation**: Powered by **Google Gemini 2.5 Flash**, creating custom itineraries tailored to user preferences (Budget, Transport, Hotel Tier, Food, Interests, Travel Pace, Group Type).
- 📸 **Dynamic Real-World Photography**: Integrated with **Pexels REST API** & **Google Places API** to automatically retrieve location-matched photography for places, hotels, dining spots, and hidden gems.
- 🌤️ **Live Weather Forecasts**: Integrated with **Open-Meteo & OpenWeatherMap APIs** for 5-day destination weather condition forecasts & travel advisories.
- 🔐 **JWT Authentication & Security**: Complete User Registration, Login, and Protected Routes with BCrypt password hashing and JWT sessions.
- 📄 **Multi-Page Executive PDF & Print Export**: Professional 3-layer print format featuring **TripWise AI** company header, executive strategy summary, and multi-page detailed itinerary timelines.
- 💰 **Budget & Expense Tracker**: Interactive category breakdown (Hotel, Food, Transport, Activities) and expense log with remaining budget calculations.
- 🎒 **Essential Packing Checklist**: Tailored packing list generator matching trip duration and destination activities.

---

## 🚀 Quick Start Guide

### 1. Prerequisites
- **Node.js**: `v18.x` or higher
- **MongoDB**: Running locally at `mongodb://localhost:27017/` or MongoDB Atlas URI

### 2. Backend Setup
```bash
cd server
npm install
npm run dev
```

Create a `server/.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tripwise-ai
JWT_SECRET=your_jwt_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
PEXELS_API_KEY=your_pexels_api_key_here
```

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛡️ Security & API Key Protection

> [!IMPORTANT]
> The `.env` files containing secret API keys (`GEMINI_API_KEY`, `PEXELS_API_KEY`, `JWT_SECRET`) are explicitly listed in `.gitignore` and are **NEVER** committed to GitHub.

---

## 🛠️ GitHub Repository Commands

To push this repository to your GitHub account:

```bash
# 1. Initialize git (if not initialized)
git init

# 2. Add files
git add .

# 3. Commit changes
git commit -m "Initial commit of TripWise AI Full-Stack App"

# 4. Add your GitHub repository link
git remote add origin YOUR_GITHUB_REPO_URL

# 5. Push code to main branch
git branch -M main
git push -u origin main
```
