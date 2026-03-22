# SkyCast Weather

A modern, animated weather dashboard built with HTML, CSS, and JavaScript using the OpenWeather API.

## Overview

SkyCast Weather lets users search any city and view:

- Current weather conditions
- Real-time temperature (with C/F toggle)
- Feels-like temperature and weather summary
- Sunrise and sunset times
- Details panel (wind, humidity, pressure, visibility)
- Hourly weather blocks
- Multi-day forecast strip

The UI includes animated backgrounds and weather-based visual themes (clear, clouds, rain, thunderstorm, snow, etc.).

## Features

- City search with button click and Enter key support
- OpenWeather current weather + 5-day forecast integration
- Dynamic theme switching based on weather type and day/night icon
- Unit conversion toggle between Celsius and Fahrenheit
- Animated illustrated background layers
- Rain and cloud scene overlays
- Responsive layout for desktop and mobile

## Tech Stack

- HTML5
- CSS3 (custom animations and layered scenes)
- Vanilla JavaScript (ES6)
- OpenWeather API

## Project Structure

- `index.html` - Main layout, animated scene layers, weather dashboard sections
- `style.css` - Full visual system, weather themes, overlays, responsive styles
- `script.js` - API integration, rendering logic, forecasting and interaction handling
- `README.md` - Documentation

## How It Works

1. User enters a city in the search box.
2. App fetches data from:
   - `weather` endpoint (current conditions)
   - `forecast` endpoint (5-day / 3-hour data)
3. App renders the current weather panel, hourly blocks, and daily forecast strip.
4. UI theme updates according to weather condition and day/night icon.

## Notes

- OpenWeather free tier provides 5-day forecast data in 3-hour intervals.
- Day cards are built by grouping forecast slots by date.
- Hourly row is generated from near-term forecast entries and can vary by data availability.

## Future Improvements

- Add geolocation support (auto-detect current city)
- Add favorite cities and localStorage persistence
- Add richer precipitation and UV index metrics
- Add loading skeletons and clearer API error banners
