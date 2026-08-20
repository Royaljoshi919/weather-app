// js/storage.js

export const getSearchHistory = () => {
    // JSON parse and Local Storage (16, 22)
    const history = localStorage.getItem('weatherSearchHistory');
    return history ? JSON.parse(history) : [];
};

export const saveToHistory = (city) => {
    let history = getSearchHistory();
    
    // Arrays & Methods (5, 7): Prevent duplicates and keep only last 5
    if (!history.includes(city)) {
        // Spread operator (9) to create a new array
        history = [city, ...history].slice(0, 5); 
        localStorage.setItem('weatherSearchHistory', JSON.stringify(history));
    }
};