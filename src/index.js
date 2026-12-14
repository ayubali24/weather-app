const weatherFormContainer = document.getElementById("weather-form-container");

const searchInput = document.getElementById("weather");

weatherFormContainer.addEventListener("submit", (e) => {
  e.preventDefault();
  //   console.log("search input", searchInput.value)
  const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${searchInput.value}?unitGroup=us&include=current,days&elements=datetime,temp,tempmax,humidity&contentType=json`;
  //   const url = "https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Reston,VA/?unitGroup=us&include=days&elements=datetime,tempmax,tempmin,humidity&contentType=flatjson"
  console.log("hey", url);
  getWeather(url).catch(console.error);
});

async function getWeather(url) {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Weather API error: ${response.status}`);
  }

  const weatherData = await response.json();

  console.log(weatherData);
}
