import React, { useState } from "react";
import axios from "axios";
import { Line } from "react-chartjs-2";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
} from "chart.js";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState("");

  const apiKey = "5a870af7293c870d54f723345abea927";

  const fetchData = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await axios.get(
        "https://api.openweathermap.org/data/2.5/weather",
        {
          params: {
            q: city,
            appid: apiKey,
            units: "metric"
          }
        }
      );

      setWeather(response.data);

      setHistory(old => [
        ...old,
        {
          time: new Date().toLocaleTimeString(),
          temp: response.data.main.temp
        }
      ]);
    } catch {
      setError("City not found or API request failed.");
      setWeather(null);
    }
  };

  const chartData = {
    labels: history.map(item => item.time),

    datasets: [{
      label: "Temperature (°C)",
      data: history.map(item => item.temp),
      borderColor: "blue",
      backgroundColor: "lightblue"
    }]
  };

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>

      <h1>Weather Forecast App</h1>

      <form onSubmit={fetchData}>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={e => setCity(e.target.value)}
          required
        />

        <button type="submit">
          Get Weather
        </button>

      </form>

      {error && <p>{error}</p>}

      {weather && (
        <div>

          <h2>{weather.name}</h2>

          <p>
            Temperature: {weather.main.temp} °C
          </p>

          <p>
            Description: {weather.weather[0].description}
          </p>

          <p>
            Feels Like: {weather.main.feels_like} °C
          </p>

          <p>
            Humidity: {weather.main.humidity}%
          </p>

          <p>
            Pressure: {weather.main.pressure} hPa
          </p>

          <p>
            Wind Speed: {weather.wind.speed} m/s
          </p>

        </div>
      )}

      <h2>Temperature History</h2>

      {history.length > 0
        ? <Line data={chartData} />
        : <p>Enter a city to display the chart.</p>
      }

    </div>
  );
}

export default Weather;