const axios = require('axios');

const API_KEY = "1aa3b3a2a30479c44d2b14e77bed9a07";
const BASE_URL = "http://api.openweathermap.org/data/2.5/weather?appid=" + API_KEY + "&q=";

async function getWeatherData(city) {
    try {
        const url = BASE_URL + city + "&units=metric&lang=fr";
        const response = await axios.get(url);
        return response.data;
    } catch (error) {
        throw error;
    }
}

async function displayWeather(city) {
    try {
        const data = await getWeatherData(city);
        
        console.log("=== Météo à ",city," (avec Axios) ===");
        console.log("Description :", data.weather[0].description);
        console.log("Température :", data.main.temp, "°C");
        console.log("Humidité :", data.main.humidity, "%");
    } catch (error) {
        console.error("Erreur :", error.message);
    }
}

displayWeather("Sousse");