# ✈️ TripWise AI — AI-Powered Travel Planner

> **Your trip. Planned around you.**

TripWise AI is an intelligent travel planning platform that helps users create personalized, budget-friendly travel plans in one place.

Instead of searching separately for hotels, restaurants, tourist attractions, transportation, weather, and routes, TripWise brings everything together and uses AI to turn your preferences into a practical day-by-day itinerary.

---

## 🌍 What Problem Does It Solve?

Planning a trip usually means switching between multiple platforms:

* Search engines for tourist places
* Maps for routes
* Hotel booking websites
* Restaurant platforms
* Weather applications
* Travel blogs
* Budget calculators

This makes trip planning time-consuming and difficult to organize.

**TripWise AI solves this by bringing the planning process into a single platform.**

Users provide their destination, budget, travel style, and preferences. TripWise then creates a personalized travel plan.

---

# ✨ Features

### 🧠 AI Trip Planner

Generate a personalized itinerary based on:

* Starting location
* Destination
* Travel dates
* Budget
* Number of travelers
* Travel type
* Transportation
* Food preferences
* Interests

---

### 💰 Smart Budget Planning

Track and optimize the estimated trip cost.

The system divides the budget into:

* Transportation
* Hotels
* Food
* Activities
* Local transportation
* Shopping
* Miscellaneous

If the trip exceeds the budget, the AI can suggest cheaper alternatives.

---

### 🚆 Transportation Recommendations

Compare different ways to reach the destination:

* Flight
* Train
* Bus
* Car
* Cab

The system considers:

* Estimated cost
* Travel time
* User preferences

---

### 🏨 Hotel Recommendations

Find suitable hotels based on:

* Budget
* Location
* Rating
* Distance from attractions
* Amenities
* Travel type

Examples:

* Best Value
* Best Location
* Budget Pick
* Best for Couples

---

### 🍴 Restaurant Recommendations

Discover restaurants based on:

* Cuisine
* Budget
* Rating
* Location
* Food preferences
* Travel type

Categories include:

* Local Food
* Budget Friendly
* Vegetarian
* Family Friendly
* Romantic
* Fine Dining
* Street Food

---

### 📍 Famous Tourist Places

Discover popular attractions with:

* Ratings
* Descriptions
* Entry fees
* Recommended duration
* Best visiting time
* Distance

---

### 💎 Hidden Gems

Discover lesser-known places and local experiences beyond the usual tourist attractions.

---

### 🗓️ Day-by-Day Itinerary

TripWise generates a structured daily plan including:

* Time
* Location
* Activities
* Restaurants
* Travel time
* Distance
* Estimated cost

Users can also regenerate a single day without changing the entire trip.

---

### 🗺️ Smart Route Optimization

The system organizes places based on their geographical location to reduce:

* Travel distance
* Travel time
* Transportation cost

Users can view their itinerary on a map and optimize their route.

---

### 🌦️ Weather-Aware Planning

The itinerary can consider weather conditions.

For example:

> Rain is expected tomorrow afternoon, so the outdoor activity can be moved to another day and an indoor attraction can be suggested.

---

### 🤖 AI Travel Assistant

Users can chat with an AI travel assistant during their trip.

Example:

> **User:** What should I do tonight?

> **TripWise:** You're already near Baga Beach. I'd suggest watching the sunset, having dinner nearby, and checking out the night market afterward.

Users can ask:

* What should I do today?
* Find a nearby restaurant
* What should I pack?
* Make tomorrow cheaper
* Change tomorrow's plan
* Is this place worth visiting?

---

### 🎒 AI Packing List

Generate a personalized packing checklist based on:

* Destination
* Weather
* Trip duration
* Activities
* Travel type

---

### 💳 Expense Tracker

Track actual trip expenses and compare them with the planned budget.

Categories:

* Hotel
* Food
* Transportation
* Activities
* Shopping
* Other

For group trips, users can split expenses between travelers.

---

### ❤️ Save Trips & Places

Users can save:

* Complete trips
* Hotels
* Restaurants
* Tourist attractions
* Hidden gems

---

### 📄 PDF Trip Export

Generate a downloadable travel plan containing:

* Trip overview
* Transportation
* Hotel
* Restaurants
* Attractions
* Daily itinerary
* Budget
* Map
* Packing checklist

---

# 🏗️ System Architecture

```text
                    ┌─────────────────────┐
                    │     React Frontend  │
                    │                     │
                    │  Trip Planner UI    │
                    │  Trip Dashboard     │
                    │  Maps & Itinerary   │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │ Node.js + Express   │
                    │      Backend        │
                    └──────────┬──────────┘
                               │
             ┌─────────────────┼─────────────────┐
             │                 │                 │
             ▼                 ▼                 ▼
       ┌───────────┐     ┌───────────┐    ┌────────────┐
       │ Gemini AI │     │ Places API│    │ Weather API│
       └───────────┘     └───────────┘    └────────────┘
             │                 │                 │
             └─────────────────┼─────────────────┘
                               ▼
                    ┌─────────────────────┐
                    │      MongoDB        │
                    │                     │
                    │ Users               │
                    │ Trips               │
                    │ Saved Places        │
                    │ Expenses            │
                    └─────────────────────┘
```

---

# 🛠️ Tech Stack

## Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Tailwind CSS
* React Router

## Backend

* Node.js
* Express.js
* REST APIs

## Database

* MongoDB
* Mongoose

## AI

* Google Gemini API

## APIs

* Google Maps / Places API
* Weather API
* Transportation / travel APIs

## Development Tools

* Git
* GitHub
* VS Code
* Postman

---

# 📁 Project Structure

```text
tripwise-ai/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── layouts/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── utils/
│   │   └── App.jsx
│   │
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   ├── services/
│   ├── utils/
│   ├── config/
│   ├── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
└── README.md
```

---

# 🚀 Getting Started

## 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/tripwise-ai.git
```

Move into the project:

```bash
cd tripwise-ai
```

---

# 🎨 Frontend Setup

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

---

# ⚙️ Backend Setup

Open another terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Start the backend:

```bash
npm run dev
```

---

# 🔐 Environment Variables

Create a `.env` file inside the backend directory.

Example:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

GEMINI_API_KEY=your_gemini_api_key

GOOGLE_MAPS_API_KEY=your_google_maps_api_key

WEATHER_API_KEY=your_weather_api_key

JWT_SECRET=your_jwt_secret
```

Never commit your `.env` file to GitHub.

---

# 🔄 How Trip Planning Works

```text
User
 │
 ▼
Enter Trip Details
 │
 ├── From
 ├── Destination
 ├── Budget
 ├── Dates
 ├── Travelers
 ├── Travel Type
 ├── Transport
 ├── Food Preferences
 └── Interests
 │
 ▼
Backend
 │
 ▼
Fetch Real Travel Data
 │
 ├── Places
 ├── Hotels
 ├── Restaurants
 ├── Weather
 └── Routes
 │
 ▼
Gemini AI
 │
 ▼
Personalized Recommendations
 │
 ▼
Budget Optimization
 │
 ▼
Day-by-Day Itinerary
 │
 ▼
Trip Dashboard
```

---

# 🤖 AI Recommendation Approach

TripWise does not rely on AI to invent real-world information.

Real-world information such as:

* Hotel prices
* Restaurant locations
* Ratings
* Opening hours
* Tourist attraction locations
* Weather
* Travel distance

should come from external APIs.

The AI receives this structured information and uses it to:

* Select suitable options
* Explain recommendations
* Build the itinerary
* Optimize the budget
* Arrange activities
* Personalize the trip

This makes the recommendations more reliable and useful.

---

# 🧪 Example Input

```json
{
  "from": "Chennai",
  "destination": "Goa",
  "budget": 30000,
  "travelers": 2,
  "travelType": "couple",
  "duration": 5,
  "transport": "train",
  "foodPreference": "vegetarian",
  "interests": [
    "beaches",
    "food",
    "nature",
    "photography"
  ]
}
```

---

# 📤 Example AI Output

```text
Trip: Chennai → Goa

Duration: 5 Days / 4 Nights
Travelers: 2
Budget: ₹30,000

Transportation:
Train
Estimated Cost: ₹6,000

Hotel:
Recommended budget-friendly stay
Estimated Cost: ₹7,500

Food:
Estimated Cost: ₹5,000

Activities:
Estimated Cost: ₹4,000

Local Transport:
Estimated Cost: ₹3,000

Miscellaneous:
₹2,500

Estimated Total:
₹28,000
```

The system then creates a day-by-day itinerary using the selected places.

---

# 🔮 Future Improvements

Planned features include:

* Real-time hotel availability
* Real-time transportation availability
* Flight price comparison
* Hotel booking integration
* Restaurant reservation integration
* Multi-language support
* Voice-based travel assistant
* Offline trip access
* Personalized recommendations based on previous trips
* Collaborative trip planning
* Group voting for places
* Travel safety alerts
* Currency conversion for international trips
* Visa information
* Local event recommendations

---

# 🔒 Security

The application should:

* Keep API keys on the backend
* Never expose secret keys in frontend code
* Use environment variables
* Authenticate users securely
* Validate user input
* Protect API routes
* Sanitize database queries
* Use secure JWT authentication

---

# 📊 Project Status

🚧 **Currently in Development**

### Completed

* [ ] Landing page
* [ ] Trip planner UI
* [ ] AI itinerary generation
* [ ] Budget planner
* [ ] Hotel recommendations
* [ ] Restaurant recommendations
* [ ] Tourist attractions
* [ ] Smart map
* [ ] Weather integration
* [ ] AI travel assistant
* [ ] Packing list
* [ ] Expense tracker
* [ ] Authentication
* [ ] MongoDB integration
* [ ] PDF export
* [ ] Deployment

---

# 🎯 Project Goal

The goal of TripWise AI is to make travel planning simpler.

Instead of spending hours researching:

**Where to go → Where to stay → Where to eat → What to do → How much it costs → How to get there**

TripWise brings everything together into one personalized travel plan.

---

# 👨‍💻 Author

**Santhosh Kumar R**

B.Tech Information Technology

Interested in:

* Software Development
* AI & Generative AI
* Data Structures & Algorithms
* Full-Stack Development

---

# ⭐ Contributing

Contributions, suggestions, and feedback are welcome.

If you have an idea that could make TripWise better, feel free to open an issue or submit a pull request.

---

# 📜 License

This project is currently intended for educational and development purposes.

Add an appropriate open-source license before distributing the project publicly.
