const apiKey = "f723635bf458a1c34aa3d92ced7b529f";

function getWeather() {
  const city = document.getElementById("city").value;

  if (city === "") {
    alert("Please enter country or city name");
    return;
  }

  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`)
    .then(response => response.json())
    .then(data => {
      if (data.cod === "404") {
        document.getElementById("result").innerHTML = "❌ City not found";
      } else {
        document.getElementById("result").innerHTML = `
          <p><b>📍 Location:</b> ${data.name}, ${data.sys.country}</p>
          <p><b> 🌡Temperature:</b> ${data.main.temp} °C</p>
          <p><b>☁ Weather:</b> ${data.weather[0].main}</p>
         
        `;
      }
    })
    .catch(error => {
      document.getElementById("result").innerHTML = "⚠ Error fetching data";
    });
}
