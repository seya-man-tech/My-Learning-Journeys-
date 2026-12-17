
async function getWeather() {

    const city = document.getElementById("cityInput").value;

    const error = document.getElementById("error");

    if (city === "") {
        error.textContent = "Please enter a city name!";
        return;
    }

    try {

        error.textContent = "Loading...";

        // Step 1: Find city coordinates
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found!");
        }

        const location = geoData.results[0];

        const latitude = location.latitude;
        const longitude = location.longitude;

        // Step 2: Get weather information
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`
        );

        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // Step 3: Display information
        document.getElementById("city").textContent =
            location.name;

        document.getElementById("temperature").textContent =
            current.temperature_2m + "°C";

        document.getElementById("humidity").textContent =
            current.relative_humidity_2m + "%";

        document.getElementById("wind").textContent =
            current.wind_speed_10m + " km/h";

        // Step 4: Weather description
        const code = current.weather_code;

        let description = "";
        let icon = "";

        if (code === 0) {
            description = "Clear Sky";
            icon = "☀️";
        } else if (code <= 3) {
            description = "Partly Cloudy";
            icon = "🌤️";
        } else if (code <= 48) {
            description = "Foggy";
            icon = "🌫️";
        } else if (code <= 67) {
            description = "Rainy";
            icon = "🌧️";
        } else if (code <= 77) {
            description = "Snowy";
            icon = "❄️";
        } else if (code <= 82) {
            description = "Rain Showers";
            icon = "🌦️";
        } else if (code <= 99) {
            description = "Thunderstorm";
            icon = "⛈️";
        } else {
            description = "Unknown";
            icon = "🌡️";
        }

        document.getElementById("description").textContent =
            description;

        document.getElementById("icon").textContent = icon;

        error.textContent = "";

    } catch (err) {

        error.textContent = err.message;

    }
}
