const input = document.querySelector(".input-text");
const button = document.querySelector(".search-btn");

const temp = document.querySelector(".temperature");
const city = document.querySelector(".city-name");

const humidity = document.querySelector(".humidity .value");
const wind = document.querySelector(".wind .value");

const icon = document.querySelector(".weather-icon");


// 🔥 Button click
button.addEventListener("click", function () {
    const cityValue = input.value.trim();

    if (cityValue === "") {
        alert("Enter city name");
        return;
    }

    getWeather(cityValue);
});


// 🔥 Enter key support
input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        button.click();
    }
});


// 🔥 Main function
async function getWeather(cityName) {
    try {
        const apiKey = "e1be484c3b6d09d829b5bd2271e86df9";

        const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;

        // 🔥 Loader show
        temp.innerText = "Loading...";
        city.innerText = "";

        const response = await fetch(url);
        const data = await response.json();

        // ❌ Error check
        if (data.cod === "404") {
            alert("City not found");
            return;
        }

        // ✔ UI update
        temp.innerText = Math.round(data.main.temp) + "°C";
        city.innerText = data.name;

        humidity.innerText = data.main.humidity + "%";
        wind.innerText = data.wind.speed + " km/h";

        // ✔ Icon logic
        const condition = data.weather[0].main;

        if (condition === "Clouds") {
            icon.src = "assets/cloudy.png";
        } 
        else if (condition === "Clear") {
            icon.src = "assets/sunny.png";
        } 
        else if (condition === "Rain") {
            icon.src = "assets/rain.png";
        } 
        else {
            icon.src = "assets/icon.png";
        }

        // 🔥 Background change
        document.body.classList.remove("sunny-bg", "cloudy-bg", "rainy-bg");

        if (condition === "Clear") {
            document.body.classList.add("sunny-bg");
        } 
        else if (condition === "Clouds") {
            document.body.classList.add("cloudy-bg");
        } 
        else if (condition === "Rain") {
            document.body.classList.add("rainy-bg");
        }

    } catch (error) {
        alert("Something went wrong");
        console.error(error);
    }
}