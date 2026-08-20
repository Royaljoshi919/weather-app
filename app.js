// js/app.js

// ES Modules (18): Importing functionality from other files
// app.js
import { fetchWeather } from './api.js';
import { getSearchHistory, saveToHistory } from './storage.js';
import { toggleLoading, displayError, renderWeather, renderHistory } from './ui.js';
// DOM Elements
const form = document.getElementById('weather-form');
const cityInput = document.getElementById('city-input');

// The main orchestration function
const handleWeatherSearch = async (cityName) => {
    if (!cityName) return;

    toggleLoading(true);

    try {
        const weatherData = await fetchWeather(cityName);
        
        // If successful, render data and update history
        renderWeather(weatherData);
        saveToHistory(weatherData.name);
        
        // Refresh the history UI
        initHistory();
        
    } catch (error) {
        displayError(error.message);
    } finally {
        // Event Loop (21): Ensures loading spinner is turned off regardless of success/fail
        toggleLoading(false);
    }
};

// Initialize History on page load
const initHistory = () => {
    const history = getSearchHistory();
    // Pass the search function so clicking a history item triggers a new search
    renderHistory(history, handleWeatherSearch); 
};

// Events (12)
form.addEventListener('submit', (e) => {
    e.preventDefault(); // Prevent page reload
    
    const city = cityInput.value.trim();
    handleWeatherSearch(city);
    
    cityInput.value = ''; // Clear input
});

// Run this when the app first loads
initHistory();

// --- Live Clock Logic ---
const updateClock = () => {
    const clockElement = document.getElementById('live-clock');
    if (!clockElement) return;

    const now = new Date();
    // Localized Time Format (HH:MM:SS AM/PM)
    const timeString = now.toLocaleTimeString([], { 
        hour: '2-digit', 
        minute: '2-digit', 
        second: '2-digit',
        hour12: true 
    });

    clockElement.textContent = timeString;
};

// Har 1 second (1000 ms) mein time update hoga
setInterval(updateClock, 1000);

// Page load hote hi instant execute karein
updateClock();