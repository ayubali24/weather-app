# Weather App

A responsive weather application that retrieves and displays current weather conditions using the Visual Crossing Weather API.

Built as part of [The Odin Project's JavaScript curriculum](https://www.theodinproject.com/lessons/node-path-javascript-weather-app), with an emphasis on asynchronous JavaScript, API integration, application state, and error handling.

## Live Demo

[View Weather App](https://ayubali24.github.io/weather-app/)

## Features

- Search for weather information by city or ZIP code.
- Display current temperature, feels-like temperature, weather conditions, daily high and low, humidity, and wind speed.
- Switch between Fahrenheit and Celsius without additional API requests.
- Preserve the selected temperature unit across searches.
- Validate empty and whitespace-only search inputs.
- Display user-friendly error messages for failed requests.
- Provide an animated loading indicator during API requests.
- Prevent overlapping requests by disabling search during loading.
- Responsive layout for desktop and mobile devices.
- Accessible temperature controls using `aria-pressed`.

## Technologies Used

- JavaScript (ES6+)
- HTML5
- CSS3
- Webpack
- npm
- ESLint
- Prettier
- Visual Crossing Weather API
- Git and GitHub
- GitHub Pages

## Engineering Concepts

This project provided practical experience with:

- Asynchronous programming using Promises and async/await.
- HTTP requests, response status codes, and JSON parsing.
- Error propagation and centralized error handling.
- Promise cleanup using `.finally()`.
- Application state management.
- Separation of data processing and DOM rendering.
- Pure functions and reusable data transformations.
- Client-side form validation using the Constraint Validation API.
- Race condition prevention.
- Manual regression testing and mock-data testing.

## Running Locally

1. Clone the repository: `git clone https://github.com/ayubali24/weather-app.git`
2. Navigate to the project directory: `cd weather-app`
3. Install dependencies: `npm install`
4. Start the development server: `npm run dev`

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Generate the production build |
| `npm run lint` | Run ESLint |
| `npm run format` | Format files using Prettier |
| `npm run format:check` | Check code formatting |

## Testing

Manual regression testing covered form validation, temperature conversion, state persistence, repeated searches, network failures, HTTP errors, loading states, overlapping request prevention, and responsive layouts.

Mock weather data was also used to test temperature conversion independently of the external API.

## Known Limitations

The application currently uses unauthenticated Visual Crossing API requests, which are subject to provider usage limits. Weather retrieval may temporarily become unavailable when these limits are reached.

## Acknowledgments

- [The Odin Project](https://www.theodinproject.com/)
- [Visual Crossing Weather API](https://www.visualcrossing.com/weather-api)
