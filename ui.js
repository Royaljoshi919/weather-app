// js/ui.js

// DOM Element Selections (11)
const currentWeatherSec = document.getElementById('current-weather');
const cityNameEl = document.getElementById('city-name');
const tempEl = document.getElementById('temp');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const weatherIcon = document.getElementById('weather-icon');
const errorMsg = document.getElementById('error-message');
const loadingSpinner = document.getElementById('loading-spinner');
const historyList = document.getElementById('search-history-list');

export const toggleLoading = (isLoading) => {
    if (isLoading) {
        loadingSpinner.classList.remove('hidden');
        currentWeatherSec.classList.add('hidden');
        errorMsg.classList.add('hidden');
    } else {
        loadingSpinner.classList.add('hidden');
    }
};

export const displayError = (message) => {
    errorMsg.textContent = message;
    errorMsg.classList.remove('hidden');
    currentWeatherSec.classList.add('hidden');
};

export const renderWeather = (data) => {
    // Destructuring Objects (8, 6)
    const { name } = data;
    const { temp, humidity } = data.main;
    const { description, icon } = data.weather[0];

    // DOM Updates (11)
    cityNameEl.textContent = name;
    tempEl.textContent = Math.round(temp);
    descriptionEl.textContent = description;
    humidityEl.textContent = humidity;
    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}@2x.png`;

    currentWeatherSec.classList.remove('hidden');
    errorMsg.classList.add('hidden');
};

export const renderHistory = (historyArray, onHistoryClick) => {
    historyList.innerHTML = '';
    
    // Array map (7)
    historyArray.forEach(city => {
        const li = document.createElement('li');
        li.textContent = city;
        // Closures (19): The listener remembers the 'city' variable
        li.addEventListener('click', () => onHistoryClick(city));
        historyList.appendChild(li);
    });
};