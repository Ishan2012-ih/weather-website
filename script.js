async function getWeather() {

    let city = document.getElementById("city").value;

    let url = `https://wttr.in/${city}?format=j1`;

    let response = await fetch(url);

    let data = await response.json();

    let temperature = data.current_condition[0].temp_C;
    let weather = data.current_condition[0].weatherDesc[0].value;
    let humidity = data.current_condition[0].humidity;

    document.getElementById("result").innerHTML =
    `
    <h3>${city}</h3>
    <p>Temperature: ${temperature}&#176;C</p>
    <p>Weather: ${weather}</p>
    <p>Humidity: ${humidity}%</p>
    `;
}