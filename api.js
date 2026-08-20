// js/api.js

// Variables & Scope (1, 4): Encapsulated constants
const API_KEY = 'b67fa63ec3a271de6da6c4409dadb8da'; // Replace with a real key
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// Functions & Async/Await (3, 14)
export const fetchWeather = async (city) => {
    // Error Handling (17)
    try {
        // Fetch & Promises (15, 13)
        const response = await fetch(`${BASE_URL}/weather?q=${city}&appid=${API_KEY}&units=metric`);
        
        if (!response.ok) {
            throw new Error('City not found');
        }
        
        // JSON (16)
        const data = await response.json();
        return data;
    } catch (error) {
        // Return the error to be handled by app.js
        throw error; 
    }
};