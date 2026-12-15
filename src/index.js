import "./styles.css";
const weatherFormContainer = document.getElementById("weather-form-container");

const searchInput = document.getElementById("weather");
const errorMessage = document.getElementById("error-message");
const loadingMessage = document.getElementById("loading-message");
const searchButton = document.getElementById("search");

let currUnitGroup = "F";
let processedData;

const errorMessages = {
  429: "Weather service usage limit reached. Please try again later.",
  500: "The weather service is temporarily unavailable.",
};
weatherFormContainer.addEventListener("submit", (e) => {
  e.preventDefault();
  errorMessage.textContent = "";
  errorMessage.hidden = true;
  const location = encodeURIComponent(searchInput.value.trim());

  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${location}?unitGroup=us&include=current,days&elements=datetime,temp,tempmax,tempmin,windspeed,humidity,feelslike,conditions&contentType=json`;

  loadingMessage.hidden = false;
  searchButton.disabled = true;
  searchButton.textContent = "Searching...";
  getWeather(url)
    .catch((error) => {
      console.error(error);
      errorMessage.textContent =
        errorMessages[error.status] ??
        "Unable to retrieve weather information. Please try again.";
      errorMessage.hidden = false;
      displayContainer.hidden = true;
    })
    .finally(() => {
      loadingMessage.hidden = true;
      searchButton.disabled = false;
      searchButton.textContent = "Search";
    });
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
    const error = new Error(`Weather API error: ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const weatherData = await response.json();
  processedData = processWeather(weatherData);
  console.log(weatherData, weatherData.resolvedAddress);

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
  document.getElementById("resolved-location").textContent = formatLocation(
    processedData.resolvedLocation,
  );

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
  updateUnitToggle(currUnitGroup);
  formatLocation(processedData.resolvedLocation);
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

function updateUnitToggle(unitGroup) {
  const fahrenheitButton = document.getElementById("fahrenheit");
  const celsiusButton = document.getElementById("celsius");

  fahrenheitButton.setAttribute(
    "aria-pressed",
    unitGroup === "F" ? "true" : "false",
  );

  celsiusButton.setAttribute(
    "aria-pressed",
    unitGroup === "C" ? "true" : "false",
  );
}

function formatLocation(location) {
  let res = location.split(" ");
  const newRes = res.map(
    (item) => item.charAt(0).toUpperCase() + item.slice(1).toLowerCase(),
  );
  return newRes.join(" ");
}
