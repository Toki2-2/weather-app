async function getWeather() {
    const cityInput = document.getElementById("cityInput").value;
    const response = await fetch("sample.json");
    const data = await response.json();
    
    const cityData = data.find(city => city.cityName.toLowerCase() === cityInput.toLowerCase());
    
    if (cityData) {
        localStorage.setItem("weatherData", JSON.stringify(cityData));
        alert("Go to each tab to get data");
    } else {
        alert("Input either - Dublin, Tokyo, New York, Berlin, or Sydney");
    }
}

function loadWeatherData() {
    const cityData = JSON.parse(localStorage.getItem("weatherData"));
    if (!cityData) return;
    
    if (document.getElementById("temperature")) {
        document.getElementById("temperature").textContent = `${cityData.temperatureCelsius}°C`;
        document.getElementById("thermometer-icon").style.color = cityData.temperatureCelsius > 20 ? "yellow" : "blue";
        updateBackground("temperature", cityData.temperatureCelsius);
    }
    if (document.getElementById("humidity")) {
        document.getElementById("humidity").textContent = `${cityData.humidity * 100}%`;
        document.getElementById("humidity-icon").style.color = cityData.humidity > 0.7 ? "blue" : "gray";
        updateBackground("humidity", cityData.humidity);
    }
    if (document.getElementById("uv")) {
        document.getElementById("uv").textContent = cityData.uvIndex;
        document.getElementById("uv-icon").style.color = cityData.uvIndex > 5 ? "red" : "green";
        updateBackground("uv", cityData.uvIndex);
    }
    if (document.getElementById("wind")) {
        document.getElementById("wind").textContent = cityData.windSpeed;
        document.getElementById("wind-icon").style.color = parseInt(cityData.windSpeed) > 20 ? "purple" : "black";
        updateBackground("wind", parseInt(cityData.windSpeed));
    }
    
    if (document.getElementById("toggleTemp")) {
        document.getElementById("toggleTemp").addEventListener("click", toggleTemperature);
    }
}

function updateBackground(section, value) {
    const body = document.body;
    switch (section) {
        case "temperature":
            body.style.backgroundColor = value > 25 ? "#ffcccb" : value > 15 ? "#f4a460" : "#add8e6";
            break;
        case "humidity":
            body.style.backgroundColor = value > 0.7 ? "#87CEEB" : "#B0C4DE";
            break;
        case "uv":
            body.style.backgroundColor = value > 5 ? "#FFD700" : "#32CD32";
            break;
        case "wind":
            body.style.backgroundColor = value > 20 ? "#D3D3D3" : "#A9A9A9";
            break;
    }
}

function toggleTemperature() {
    const tempElement = document.getElementById("temperature");
    let currentTemp = tempElement.textContent;
    let isCelsius = currentTemp.includes("°C");
    let temperature = parseFloat(currentTemp);
    
    if (isCelsius) {
        temperature = (temperature * 9/5) + 32;
        tempElement.textContent = `${temperature.toFixed(1)}°F`;
    } else {
        temperature = (temperature - 32) * 5/9;
        tempElement.textContent = `${temperature.toFixed(1)}°C`;
    }
}

document.addEventListener("DOMContentLoaded", loadWeatherData);
