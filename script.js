const inputBox = document.querySelector('.input-box');
const searchBtn = document.getElementById('searchBtn');

const weather_img = document.querySelector('.weather-img');
const temperatureValue = document.getElementById('temp-value');
const description = document.querySelector('.description');
const humidity = document.getElementById('humidity');
const wind_speed = document.getElementById('wind-speed');

const location_not_found = document.querySelector('.location-not-found');
const weather_body = document.querySelector('.weather-body');

async function checkWeather(city) {

    const api_key = "39d1d55d599b04e04cfbfd6aa0408757";

    // Use METRIC units (Celsius)
    const url =
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${api_key}`;

    const response = await fetch(url);
    const weather_data = await response.json();
    console.log("API Response =", weather_data);

    // Handle wrong city
    if (weather_data.cod === "404" || weather_data.cod === 404) {
        location_not_found.style.display = "flex";
        weather_body.style.display = "none";
        return;
    }

    // Hide error message
    location_not_found.style.display = "none";
    weather_body.style.display = "flex";

    // Update weather data
    temperatureValue.textContent = Math.round(weather_data.main.temp);
    description.textContent = weather_data.weather[0].description;
    humidity.textContent = `${weather_data.main.humidity}%`;
    wind_speed.textContent = `${Math.round(weather_data.wind.speed * 3.6)} Km/H`;

    // Change weather icon
    switch (weather_data.weather[0].main) {
        case 'Clouds':
            weather_img.src = "/assets/cloud.png";
            break;
        case 'Clear':
            weather_img.src = "/assets/clear.png";
            break;
        case 'Rain':
            weather_img.src = "/assets/rain.png";
            break;
        case 'Mist':
            weather_img.src = "/assets/mist.png";
            break;
        case 'Snow':
            weather_img.src = "/assets/snow.png";
            break;
        default:
            weather_img.src = "/assets/clear.png";
            break;
    }
}

// Search button click
searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
});
