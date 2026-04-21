# 🥗 NutriSmart AI: Gourmet Nutrition Atelier

NutriSmart AI is a premium, guest-first web application designed to decode nutrition using Artificial Intelligence. Built with a "Gourmet Aesthetic," it provides users with instant meal planning, food recognition, and habit tracking without the friction of traditional login systems.

---

## ✨ Features

### 1. 🥘 Gourmet Meal Engine
- **Logic-Based Suggestions**: AI explains *why* a meal is healthy for your specific goal.
- **Dynamic Parameters**: Custom parameters for Weight Loss, Muscle Gain, or Maintenance.
- **Budget Intelligence**: Filter suggestions based on Economy, Standard, or Premium cost levels.

### 2. 👁️ Epicurean Scan (AI Vision)
- **Visual Decoding**: Upload a photo of your plate to detect ingredients.
- **Nutritional X-Ray**: Get instant calories, macros (Protein/Carbs/Fats), and a calculated **Vitality Score**.
- **Healthy Swaps**: Suggests gourmet-level alternatives for a better health profile.

### 3. 🤖 AI Nutritionist Assistant
- **Real-Time Dialogue**: Powered by Google Gemini.
- **Personalized Advice**: Ask specific questions about recipes, ingredients, or lifestyle adjustments.

### 4. 📊 Vitality Dashboard & Insights
- **Smart Charts**: Interactive Bar Charts (via Recharts) tracking your weekly energy intake.
- **Habit Checklist**: Track hydration, fiber intake, and morning routines.
- **Context Awareness**: Suggestions based on time of day and **Live Geolocation** (Nearby Healthy Eats).

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, Tailwind CSS
- **Design & Animation**: Framer Motion, Lucide Icons
- **AI Integration**: Google Gemini API (Mocked for local demo)
- **Data & Charts**: Recharts
- **Backend (Optional Integration)**: Firebase Hosting & Functions

---

## 📂 Project Structure

```text
nutrismart-react/
├── src/
│   ├── pages/
│   │   ├── Landing.jsx        # High-conversion gourmet landing page
│   │   ├── Dashboard.jsx      # Central hub with Charts and Context Awareness
│   │   ├── MealEngine.jsx     # AI-driven meal planner
│   │   ├── Vision.jsx         # Image analysis and nutritional decoding
│   │   ├── Chat.jsx           # AI Nutritionist chat interface
│   │   └── Auth.jsx           # (Disabled) Authentication logic
│   ├── services/
│   │   └── firebase.js        # Firebase configuration
│   ├── App.jsx                # Main routing and navigation
│   ├── main.jsx               # Entry point
│   └── index.css              # Global styles and tailwind directives
├── functions/                 # Firebase Cloud Functions (Gemini Logic)
├── .env.example               # Environment variable templates
├── tailwind.config.js         # Custom brand colors and typography
└── postcss.config.js          # Tailwind processing configuration
```

---

## 🚀 Getting Started

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Access the App**:
   Navigate to `http://localhost:5173` in your browser.

---

## ⚖️ License
MIT License. Created by Antigravity AI for a premium demo experience.
