const apiKey = "aa9eae9ef1a330bbd09f44483cc11ff7";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");


async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
    let data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

    if (data.weather[0].main == "Clouds") {
        weatherIcon.src = "img/cloud.png";
    }
    else if (data.weather[0].main == "Clear") {
        weatherIcon.src = "img/clear.png";
    }
    else if (data.weather[0].main == "Rain") {
        weatherIcon.src = "img/rain.png";
    }
    else if (data.weather[0].main == "Drizzle") {
        weatherIcon.src = "img/drizzle.png";
    }
    else if (data.weather[0].main == "Mist") {
        weatherIcon.src = "img/mist.png";
    }
    else if (data.weather[0].main == "Thunder") {
        weatherIcon.src = "img/thunder.png";
    }
    else if (data.weather[0].main == "HeavyRain") {
        weatherIcon.src = "img/heavyRain.png";
    }
    else if (data.weather[0].main == "Sunny") {
        weatherIcon.src = "img/sunny.png";
    }
    else if (data.weather[0].main == "Snow") {
        weatherIcon.src = "img/snow.png";
    }
    else{
        weatherIcon.src = "img/default.png";
    }



}
searchBtn.addEventListener("click", () => {
    checkWeather(searchBox.value);
})

checkWeather(city);