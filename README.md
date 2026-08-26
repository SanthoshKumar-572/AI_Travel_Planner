# ✈️ TripWise AI — Dynamic Full-Stack AI Travel Planner

> **Smart Travel Companion · Thoughtfully Crafted Journeys · End-to-End AI Itinerary Generation**

🌐 **Live Web Application:** [https://ai-trip-planner-ldfw.onrender.com/](https://ai-trip-planner-ldfw.onrender.com/)

**TripWise AI** is a production-grade, full-stack web application that leverages **Google Gemini AI**, **Pexels Photography API**, **Open-Meteo Weather Services**, and **MongoDB** to deliver personalized, end-to-end travel itineraries with live weather updates, category-wise expense tracking, dynamic destination visual media, and executive PDF exports.

---

## 🖼️ Application Interface & UI Screenshots

### 1. User Dashboard & Portal Overview
![TripWise AI User Dashboard](client/public/dashboard-preview.png)

### 2. Explore Destinations & Places Catalog
![TripWise AI Explore Places](client/public/explore-places-preview.png)

### 3. Step-by-Step AI Trip Planning Wizard & Review
![TripWise AI Trip Planning Wizard](client/public/wizard-review-preview.png)

### 4. Smart AI Budget Tier Selection
![TripWise AI Budget Options Selection](client/public/budget-options-preview.png)

### 5. Public Landing Page & Portal
![TripWise AI Landing Page](client/public/website-screenshot.png)

### 6. Authentication Portal
![TripWise AI Login Portal](client/public/auth-portal-screenshot.png)

---

## 🌟 Key Features & Capabilities

- 🧠 **Smart AI Itinerary Generation**: Powered by **Google Gemini 2.5 Flash**, creating highly structured, custom itineraries tailored to user budget, transport, hotel preference, dietary needs, pace, and group dynamics.
- 📸 **Dynamic High-Resolution Photography**: Integrated with the **Pexels REST API** to fetch location-matched photos for destinations, hotels, dining spots, and hidden gems.
- 🌤️ **Live Weather Forecast & Advisories**: Integrated with **Open-Meteo APIs** for real-time 5-day destination weather forecasts, temperature trends, and travel advisories.
- 🔐 **Robust Authentication & Security**: Complete user lifecycle management including standard JWT login/registration, **Google OAuth 2.0** single sign-on via `@react-oauth/google`, BCrypt password hashing, and secure reset flows with **Nodemailer**.
- 💰 **Interactive Budget & Expense Tracker**: Categorized expense log (Accommodation, Transport, Food, Activities) with remaining budget calculations and interactive visual summaries.
- 📄 **Multi-Page Executive PDF & Print Export**: Professional print engine featuring executive trip summaries, itemized daily schedules, and formatted travel timeline documents.
- 🎒 **Tailored Packing Checklist Generator**: Automated packing item generator matched against trip duration and expected destination activities.

---

## 🏗️ End-to-End System Architecture & Data Flow

```text
                               ┌──────────────────────────────────┐
                               │       React 18 + Vite Web App    │
                               │    (Tailwind CSS + Lucide Icons) │
                               └────────────────┬─────────────────┘
                                                │ REST API (JSON / JWT)
                                                ▼
                               ┌──────────────────────────────────┐
                               │    Node.js + Express REST API    │
                               │      (Authentication & CORS)     │
                               └────────────────┬─────────────────┘
                                                │
         ┌───────────────────────┬──────────────┴──────────────┬───────────────────────┐
         ▼                       ▼                             ▼                       ▼
┌─────────────────┐     ┌──────────────────┐        ┌───────────────────┐    ┌──────────────────┐
│ MongoDB Database│     │ Google Gemini AI │        │  Pexels Media API │    │ Open-Meteo API   │
│  (Mongoose ORM) │     │ (Itinerary Engine│        │(Destination Photos│    │ (Live Weather)   │
└─────────────────┘     └──────────────────┘        └───────────────────┘    └──────────────────┘
```

### End-to-End Workflow Breakdown:
1. **User Request & Configuration**: The user configures trip parameters (Destination, Duration, Budget Tier, Companion Type, Interests) in the React frontend.
2. **Backend AI Prompting**: Express backend validates JWT credentials and formats a structured JSON generation prompt for **Google Gemini AI**.
3. **Structured Response Parsing**: Gemini returns a JSON-formatted multi-day schedule containing daily morning/afternoon/evening activities, estimated costs, recommended hotels, and local food recommendations.
4. **Media & Weather Enrichment**: The backend concurrently fetches location photography via **Pexels API** and live forecast metrics via **Open-Meteo API**.
5. **Persistence & UI Rendering**: The complete trip object is stored in **MongoDB** and delivered back to the client interface for real-time interactive editing, expense tracking, and PDF printing.

---

## 🛠️ Tech Stack & Dependencies

### Frontend (`/client`)
- **Core Framework**: React 18, Vite
- **Styling & UI**: Tailwind CSS, Lucide React Icons
- **Authentication**: `@react-oauth/google`
- **State & HTTP**: Fetch API, Local Storage / React State

### Backend (`/server`)
- **Runtime & Server**: Node.js, Express.js
- **Database**: MongoDB with Mongoose ODM
- **Security**: JSON Web Tokens (JWT), BCryptJS, CORS
- **AI & External APIs**: `@google/generative-ai` (Gemini API), Pexels REST API, Open-Meteo Weather API
- **Utilities**: Nodemailer (Email Reset), Dotenv

---

## 📂 Repository Directory Structure

```text
AI_Travel_Planner/
├── client/                      # React + Vite Frontend Application
│   ├── public/                  # Static assets & UI screenshots
│   │   ├── landing-screenshot.png
│   │   └── dashboard-screenshot.jpg
│   ├── src/
│   │   ├── api/                 # Modular API client wrappers
│   │   ├── components/          # Reusable UI components & layouts
│   │   ├── pages/               # Application page views & auth flows
│   │   ├── App.jsx              # Main App router & context provider
│   │   └── index.css            # Tailwind CSS design system styles
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Node.js + Express Backend REST API
│   ├── config/                  # DB Connection & API Configuration
│   │   └── db.js
│   ├── controllers/             # Business logic controllers
│   │   ├── authController.js
│   │   ├── tripController.js
│   │   ├── expenseController.js
│   │   └── weatherController.js
│   ├── middleware/              # Auth & Error handling middlewares
│   │   ├── authMiddleware.js
│   │   └── errorMiddleware.js
│   ├── models/                  # Mongoose Schema Definitions
│   │   ├── User.js
│   │   ├── Trip.js
│   │   └── Expense.js
│   ├── routes/                  # API Endpoint Route handlers
│   │   ├── authRoutes.js
│   │   ├── tripRoutes.js
│   │   ├── expenseRoutes.js
│   │   └── aiRoutes.js
│   ├── services/                # External API integration wrappers
│   │   ├── geminiService.js
│   │   └── pexelsService.js
│   ├── app.js                   # Express App middleware configuration
│   ├── server.js                # Server entry point & DB listener
│   └── package.json
│
└── README.md                    # End-to-End Project Documentation
```

---

## 🔌 API Endpoints Reference

### Authentication Routes (`/api/auth`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/auth/register` | Register new user account | ❌ |
| `POST` | `/api/auth/login` | Authenticate user & return JWT token | ❌ |
| `POST` | `/api/auth/google` | Authenticate / Register via Google OAuth | ❌ |
| `POST` | `/api/auth/forgot-password` | Send password reset token email | ❌ |
| `POST` | `/api/auth/reset-password` | Reset password using valid token | ❌ |

### Trip Management Routes (`/api/trips`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `POST` | `/api/trips/generate` | Generate full trip itinerary using Gemini AI |  |
| `GET` | `/api/trips` | Get all saved trips for authenticated user |  |
| `GET` | `/api/trips/:id` | Get detailed trip plan by ID |  |
| `PUT` | `/api/trips/:id` | Update trip details or itinerary items |  |
| `DELETE`| `/api/trips/:id` | Delete saved trip from database |  |

### Expense & Utility Routes (`/api/expenses`, `/api/weather`, `/api/places`)
| Method | Endpoint | Description | Auth Required |
| :--- | :--- | :--- | :---: |
| `GET` | `/api/expenses/:tripId` | Fetch expenses log for specific trip |  |
| `POST` | `/api/expenses` | Add new expense log item |  |
| `DELETE`| `/api/expenses/:id` | Delete expense entry |  |
| `GET` | `/api/weather` | Fetch forecast data for destination city | ❌ |
| `GET` | `/api/places/search` | Search Pexels for location images | ❌ |

---

## 🚀 Installation & Local Development Setup

### 1. Prerequisites
- **Node.js**: `v18.x` or later
- **MongoDB**: Active local MongoDB instance (`mongodb://localhost:27017`) or MongoDB Atlas connection URI

### 2. Configure Server Environment
Create `server/.env` with the following variables:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tripwise-ai
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_google_gemini_api_key
PEXELS_API_KEY=your_pexels_api_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password
```

### 3. Configure Client Environment
Create `client/.env` (optional for Google Auth client ID):
```env
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

### 4. Start Backend Server
```bash
cd server
npm install
npm run dev
```
*(Server will start on `http://localhost:5000`)*

### 5. Start Frontend Application
```bash
cd client
npm install
npm run dev
```
*(Frontend will launch on `http://localhost:3000`)*

---

## 👨‍💻 Author & Project Maintainer

**Santhosh Kumar R**
- **Degree**: B.Tech Information Technology
- **GitHub Repository**: [SanthoshKumar-572/AI_Travel_Planner](https://github.com/SanthoshKumar-572/AI_Travel_Planner)
