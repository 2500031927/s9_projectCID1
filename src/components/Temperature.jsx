import React, { useState } from "react";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("");

  const getTempColor = () => {
    if (temp >= 40) return "#ff4d6d";
    if (temp >= 30) return "#ff9f1c";
    if (temp >= 20) return "#00d4ff";
    return "#ffffff";
  };

  const getTemperature = () => {
    if (!city) return;

    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: city, count: 1 },
      })
      .then((res) => {
        const { latitude, longitude } = res.data.results[0];
        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true,
          },
        });
      })
      .then((res) => {
        setTemp(res.data.current_weather.temperature);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="page-container weather-page">
      {/* Page Heading */}
      <h3 className="weather-title">
        🌤️ Weather Temperature Checker
      </h3>

      {/* City Dropdown */}
      <select
        className="city-select"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        <option value="">-- Select City --</option>
        <option value="Guntur">Guntur</option>
        <option value="Vijayawada">Vijayawada</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Chennai">Chennai</option>
        <option value="Bangalore">Bangalore</option>
        <option value="Delhi">Delhi</option>
        <option value="Australia">Australia</option>
      </select>

      <button className="temp-btn" onClick={getTemperature}>
        Get Temperature
      </button>

      {/* Temperature Output */}
      {temp !== null && (
        <h1 className="temp-result" style={{ color: getTempColor() }}>
          {temp} °C
        </h1>
      )}
    </div>
  );
};

export default Temperature;        