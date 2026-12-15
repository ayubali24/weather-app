import "./styles.css";
const weatherFormContainer = document.getElementById("weather-form-container");

const searchInput = document.getElementById("weather");
let currUnitGroup = "F";
let processedData;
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

  processedData = processWeather(weatherData);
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

function displayWeather(processedData) {
  document.getElementById("resolved-location").textContent =
    processedData.resolvedLocation;

  document.getElementById("current-temp").textContent = formatTemp(
    processedData.currentTemp,
    currUnitGroup,
  );

  document.getElementById("feels-like-temp").textContent =
    `Feels like ${formatTemp(processedData.feelsLikeTemp, currUnitGroup)}`;

  document.getElementById("weather-conditions").textContent =
    processedData.weatherConditions;

  document.getElementById("daily-high").textContent = formatTemp(
    processedData.dailyHigh,
    currUnitGroup,
  );

  document.getElementById("daily-low").textContent = formatTemp(
    processedData.dailyLow,
    currUnitGroup,
  );

  document.getElementById("humidity").textContent =
    `${processedData.humidity}%`;

  document.getElementById("wind-speed").textContent =
    `${processedData.windSpeed} mph`;

  displayContainer.hidden = false;
}

document.getElementById("celsius").addEventListener("click", () => {
  if (!processedData) {
    return;
  }
  if (currUnitGroup !== "C") {
    currUnitGroup = "C";
    displayWeather(processedData);
  }
});

document.getElementById("fahrenheit").addEventListener("click", () => {
  if (!processedData) {
    return;
  }
  if (currUnitGroup !== "F") {
    currUnitGroup = "F";
    displayWeather(processedData);
  }
});

function formatTemp(temp, unitGroup) {
  return unitGroup === "F"
    ? `${temp}°F`
    : `${((temp - 32) * (5 / 9)).toFixed(1)}°C`;
}
