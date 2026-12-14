import "./styles.css";
const weatherFormContainer = document.getElementById("weather-form-container");

const searchInput = document.getElementById("weather");

weatherFormContainer.addEventListener("submit", (e) => {
  e.preventDefault();
  const location = encodeURIComponent(searchInput.value.trim());

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=current,days&elements=datetime,temp,tempmax,tempmin,windspeed,humidity,feelslike,conditions&contentType=json`;

  getWeather(url).catch(console.error);
});

searchInput.addEventListener("input", () => {
  if (!searchInput.value.trim()) {
    searchInput.setCustomValidity("You must enter a location");
    return;
  } else {
    searchInput.setCustomValidity("");
  }
});

async function getWeather(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const weatherData = await response.json();

  const processedData = processWeather(weatherData);
  displayWeather(processedData);
}

function processWeather(weatherData) {
  const compressedWeatherData = {
    resolvedLocation: weatherData.resolvedAddress,
    currentTemp: weatherData.currentConditions.temp,
    feelsLikeTemp: weatherData.currentConditions.feelslike,
    weatherConditions: weatherData.currentConditions.conditions,
    dailyHigh: weatherData.days[0].tempmax,
    dailyLow: weatherData.days[0].tempmin,
    humidity: weatherData.currentConditions.humidity,
    windSpeed: weatherData.currentConditions.windspeed,
  };
  return compressedWeatherData;
}

const displayContainer = document.getElementById("display-container");

function displayWeather(weatherData) {
  document.getElementById("resolved-location").textContent =
    weatherData.resolvedLocation;

  document.getElementById("current-temp").textContent =
    `${weatherData.currentTemp}°F`;

  document.getElementById("feels-like-temp").textContent =
    `Feels like ${weatherData.feelsLikeTemp}°F`;

  document.getElementById("weather-conditions").textContent =
    weatherData.weatherConditions;

  document.getElementById("daily-high").textContent =
    `${weatherData.dailyHigh}°F`;

  document.getElementById("daily-low").textContent =
    `${weatherData.dailyLow}°F`;

  document.getElementById("humidity").textContent = `${weatherData.humidity}%`;

  document.getElementById("wind-speed").textContent =
    `${weatherData.windSpeed} mph`;

  displayContainer.hidden = false;
}
