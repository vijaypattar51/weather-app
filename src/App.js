import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import Forecast from './components/Forecast';
import SearchHistory from './components/SearchHistory';
import './App.css';

const API_KEY = process.env.REACT_APP_WEATHER_API_KEY;

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchWeather = async (city) => {
    setLoading(true);
    setError('');
    try {
      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );
      const weatherData = await weatherRes.json();

      if (weatherData.cod !== 200) {
        setError('City not found. Please try again.');
        setWeather(null);
        setForecast(null);
        setLoading(false);
        return;
      }

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${API_KEY}&units=metric`
      );
      const forecastData = await forecastRes.json();

      setWeather(weatherData);
      setForecast(forecastData);

      setHistory((prev) => {
        const updated = [city, ...prev.filter((c) => c.toLowerCase() !== city.toLowerCase())];
        return updated.slice(0, 5);
      });

    } catch (err) {
      setError('Something went wrong. Check your internet connection.');
    }
    setLoading(false);
  };

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>
      <SearchBar onSearch={fetchWeather} />
      {error && <p className="error">{error}</p>}
      {loading && <p className="loading">Fetching weather...</p>}
      {weather && <WeatherCard weather={weather} />}
      {forecast && <Forecast forecast={forecast} />}
      {history.length > 0 && <SearchHistory history={history} onSelect={fetchWeather} />}
    </div>
  );
}

export default App;