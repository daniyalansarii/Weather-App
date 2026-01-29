let url = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
let apikey = "a524df58b0b1d428265ed99678c06c99";

let temp = document.getElementById("temp");
let city = document.getElementById("city");
let hump = document.getElementById("dh");
let wind = document.getElementById("wind");
let feels = document.getElementById("feels");
let condition = document.getElementById("condition");
let icon = document.getElementById("icon");

let input = document.querySelector("input");
let btn = document.getElementById("btn");

async function checkWeather(cityName) {
  try {
    const response = await fetch(url + cityName + `&appid=${apikey}`);
    const data = await response.json();

    if (data.cod !== 200) {
      alert("City not found");
      return;
    }

    temp.innerHTML = Math.round(data.main.temp) + "°C";
    city.innerHTML = data.name;
    hump.innerHTML = data.main.humidity + "%";
    wind.innerHTML = data.wind.speed + " km/h";
    feels.innerHTML = Math.round(data.main.feels_like) + "°C";
    condition.innerHTML = data.weather[0].main;

    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  } catch (error) {
    alert("Something went wrong");
  }
}

btn.addEventListener("click", () => {
  if (input.value.trim() !== "") {
    checkWeather(input.value);
    input.value = ""; 
  }
});

checkWeather("Karachi");
