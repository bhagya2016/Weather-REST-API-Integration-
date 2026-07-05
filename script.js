async function getWeather() {

    const city = document.getElementById("cityInput").value.trim();

    const weatherCard = document.getElementById("weatherCard");
    const loading = document.getElementById("loading");
    const error = document.getElementById("errorMessage");

    if (city === "") {
        error.innerHTML = "Please enter a city name.";
        weatherCard.style.display = "none";
        return;
    }

    loading.style.display = "block";
    error.innerHTML = "";
    weatherCard.style.display = "none";

    try {

        // -----------------------------
        // Step 1 : Get Latitude & Longitude
        // -----------------------------

        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            throw new Error("City not found.");
        }

        const place = geoData.results[0];

        const latitude = place.latitude;
        const longitude = place.longitude;

        // -----------------------------
        // Step 2 : Weather API
        // -----------------------------

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,pressure_msl,visibility,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        const current = weatherData.current;

        // -----------------------------
        // Step 3 : Update UI
        // -----------------------------

        document.getElementById("cityName").innerHTML = place.name;

        document.getElementById("dateTime").innerHTML =
            new Date().toLocaleString();

        document.getElementById("temperature").innerHTML =
            `${current.temperature_2m}°C`;

        document.getElementById("windSpeed").innerHTML =
            `${current.wind_speed_10m} km/h`;

        document.getElementById("humidity").innerHTML =
            `${current.relative_humidity_2m}%`;

        document.getElementById("pressure").innerHTML =
            `${current.pressure_msl} hPa`;

        document.getElementById("visibility").innerHTML =
            `${(current.visibility / 1000).toFixed(1)} km`;

        // -----------------------------
        // Weather Condition
        // -----------------------------

        let condition = "Unknown";
        let icon = "https://cdn-icons-png.flaticon.com/512/1779/1779940.png";

        switch (current.weather_code) {

            case 0:
                condition = "Clear Sky";
                icon = "https://cdn-icons-png.flaticon.com/512/869/869869.png";
                break;

            case 1:
            case 2:
            case 3:
                condition = "Partly Cloudy";
                icon = "https://cdn-icons-png.flaticon.com/512/1163/1163624.png";
                break;

            case 61:
            case 63:
            case 65:
                condition = "Rain";
                icon = "https://cdn-icons-png.flaticon.com/512/3351/3351979.png";
                break;

            case 71:
            case 73:
            case 75:
                condition = "Snow";
                icon = "https://cdn-icons-png.flaticon.com/512/642/642102.png";
                break;

            default:
                condition = "Cloudy";
        }

        document.getElementById("weatherCondition").innerHTML = condition;
        document.getElementById("weatherIcon").src = icon;

        weatherCard.style.display = "block";
    }

    catch (err) {

        error.innerHTML = err.message;
    }

    finally {

        loading.style.display = "none";
    }

}

// Search using Enter Key

document
    .getElementById("cityInput")
    .addEventListener("keypress", function (event) {

        if (event.key === "Enter") {

            getWeather();

        }

    });