import React from "react";

function WeatherCard({ data }) {
  return (
    <div className="card">
      <h2>{data.name}</h2>
      <p>Temperature: {data.main.temp} °C</p>
      <p>Humidity: {data.main.humidity}%</p>
      <p>Weather: {data.weather[0].description}</p>
    </div>
  );
}

export default WeatherCard;
