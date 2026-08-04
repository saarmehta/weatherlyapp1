# WEATHERLY

A minimal, client-side weather web application that lets users look up current weather conditions for any city and country combination.

## How It Works

1. Enter a **City** name and **Country** code (e.g., `London` + `GB`)
2. Click **Get Weather**
3. View current conditions including temperature, weather condition, humidity, and wind speed

## Setup

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/api)
2. Open `script.js` and replace `YOUR_API_KEY_HERE` with your actual API key
3. Open `index.html` in a browser

No build step, no backend, no dependencies — just three static files.

## Files

| File | Purpose |
|------|---------|
| `index.html` | App structure with search form and results area |
| `styles.css` | Minimalist, responsive styling |
| `script.js` | Fetches weather data from OpenWeatherMap and renders results |
| `README.md` | This file |

## API

Uses the [OpenWeatherMap Current Weather Data](https://openweathermap.org/current) endpoint. Data is fetched client-side via `fetch()`. Weather icons are served directly from OpenWeatherMap's CDN.

## Design

- Minimalist, modern aesthetic with generous whitespace
- Neutral palette with a blue accent color
- Clean `Inter` typography with system font fallback
- Responsive layout: single column on mobile, side-by-side inputs on desktop
- Soft shadows, rounded corners, and subtle borders

## License

This project is provided as-is for educational and personal use.