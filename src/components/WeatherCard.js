import React from 'react';

function WeatherCard({ weather }) {
  const { name, sys, main, weather: desc, wind } = weather;

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>
      <img
        src={`https://openweathermap.org/img/wn/${desc[0].icon}@2x.png`}
        alt={desc[0].description}
      />
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="desc">{desc[0].description}</p>
      <div className="details">
        <span>💧 Humidity: {main.humidity}%</span>
        <span>🌬️ Wind: {wind.speed} m/s</span>
        <span>🌡️ Feels like: {Math.round(main.feels_like)}°C</span>
      </div>
    </div>
  );
}

export default WeatherCard;