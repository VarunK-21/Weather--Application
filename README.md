# ☁️ Weather App

Beautiful, responsive weather dashboard powered by the OpenWeather API. Search any city, explore rich current conditions, inspect 5‑day trends, and save your favourite locations — all wrapped in a sleek, dark-theme UI built with React, Vite, and Tailwind CSS.

---

## ✨ Features

- 🔍 **Smart city search** with instant feedback and graceful error handling.
- 🌡️ **Current conditions panel**: temperature, feels-like, humidity, wind, pressure, sunrise/sunset-aware iconography.
- 📅 **5-day forecast** presented as both daily cards and a temperature trend visual.
- 📌 **Saved locations** list with quick “view” and “remove” actions (persisted to localStorage).
- 🌓 **Modern dark UI** inspired by the provided design system, fully responsive across breakpoints.

---

## 🛠️ Stack

- ⚛️ React 18 + React Router
- ⚡ Vite (TypeScript template)
- 🎨 Tailwind CSS
- ☁️ OpenWeather REST APIs

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd weather-app
npm install
```

### 2. Configure Environment

Create a `.env` file in the project root:

```bash
VITE_WEATHER_API_KEY=your_openweather_api_key
```

> 💡 Need a key? Sign up at [openweathermap.org](https://home.openweathermap.org/api_keys). New keys can take up to ~2 hours to activate.

### 3. Run the App

```bash
npm run dev
```

Open the URL printed in the terminal (usually http://localhost:5173).

### 4. Build for Production

```bash
npm run build
```

Serve the contents of `dist/` with any static host.

---

## 📂 Project Structure

```
src/
├─ App.tsx                # Routing & layout shell
├─ components/            # Shared layout components
├─ context/               # WeatherProvider (state + persistence)
├─ hooks/                 # Custom hooks
├─ pages/                 # Dashboard, Forecast, Saved Locations
├─ services/              # OpenWeather API client
├─ types/                 # Weather-related TypeScript types
└─ utils/                 # Formatting helpers, icon mapping
```

---

## 🌐 Environment Variables

| Name                    | Description                                          |
| ----------------------- | ---------------------------------------------------- |
| `VITE_WEATHER_API_KEY`  | OpenWeather API key used for all data requests.      |

---

## 📜 Available Scripts

| Command         | Description                                  |
| --------------- | -------------------------------------------- |
| `npm run dev`   | Start Vite dev server with HMR               |
| `npm run build` | Type-check and create production build       |
| `npm run preview` | Preview the production build locally       |

---

## 🧭 Next Ideas

- 🌐 Multi-unit support (metric/imperial toggle).
- 🔔 Weather alerts & precipitation probability.
- 🎯 Geolocation-based “Current location” quick action.
- ☀️ Theme toggle with system-preference detection.

---

## 🙌 Acknowledgements

- Design language based on user-provided mockups.
- Weather data courtesy of [OpenWeather](https://openweathermap.org/).


## WEB Application
<img width="1193" height="747" alt="Screenshot 2025-11-12 162302" src="https://github.com/user-attachments/assets/8573947c-d68c-4cb1-b877-a4332d12e38a" />
<img width="1190" height="735" alt="Screenshot 2025-11-12 162309" src="https://github.com/user-attachments/assets/84d79189-6cc8-48b9-b58a-d65c63039b34" />
<img width="1125" height="695" alt="Screenshot 2025-11-12 162407" src="https://github.com/user-attachments/assets/f8af468b-3dba-4b8e-919f-f6efea64d980" />


---



