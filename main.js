async function getweather() {

  let city = document.getElementById('cityname').value || 'Jodhpur';

  let apiresponse = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=0f2fb94282ad6a3dbf2387c407b74806&units=metric`
  );

  let apidata = await apiresponse.json();

  let temp = apidata.main.temp;
  let condition = apidata.weather[0].main;

  document.querySelector('.city').innerHTML = apidata.name;
  document.querySelector('.temp').innerHTML = temp + "°C";
  document.querySelector('.Wind').innerHTML = apidata.wind.speed + " km/h";
  document.querySelector('.Humidity').innerHTML = apidata.main.humidity + "%";

  let img = document.querySelector('.weather-img');
  let app = document.getElementById("app");
let body = document.body;

// remove old body classes
body.classList.remove("hot", "normal", "cold");

// 🌡 TEMP BASED BODY BACKGROUND
if (temp >= 30) {
  body.classList.add("hot");
  app.classList.add("hot");
  img.src = "images/hot.png";
}
else if (temp >= 20) {
  body.classList.add("normal");
  app.classList.add("normal");
  img.src = "images/clear.png";
}
else {
  body.classList.add("cold");
  app.classList.add("cold");
  img.src = "images/cold.png";
}


  // ☁️ WEATHER CONDITION OVERRIDE
  if (condition === "Rain") img.src = "images/rain.png";
  if (condition === "Clouds") img.src = "images/clouds.png";

  

  // ✅ SAFE DEBUG LOG
  console.log("Temp:", temp, "Condition:", condition, "Classes:", app.className);
}

getweather();
