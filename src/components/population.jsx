import React, { useState } from "react";
import axios from "axios";
import "../components/styles.css";

const Population = () => {
  const [city, setCity] = useState("");
  const [population, setPopulation] = useState(null);
  const [error, setError] = useState("");

  const getPopulation = async () => {
    if (!city) return;

    try {
      setError("");
      setPopulation(null);

      const res = await axios.get(
        "https://geocoding-api.open-meteo.com/v1/search",
        {
          params: { name: city, count: 1 },
        }
      );

      if (!res.data.results || res.data.results.length === 0) {
        setError("City not found!");
        return;
      }

      const data = res.data.results[0];

      if (!data.population) {
        setError("Population data not available for this city 😕");
        return;
      }

      setPopulation(data.population);
    } catch (err) {
      console.log(err);
      setError("Something went wrong!");
    }
  };

  const getPopColor = () => {
    if (population >= 10000000) return "#ff4d6d"; // red for huge cities
    if (population >= 1000000) return "#ff9f1c"; // orange for big cities
    if (population >= 500000) return "#00d4ff"; // blue for medium cities
    return "#ffffff"; // white for smaller
  };

  return (
    <div className="page-container weather-page">
      {/* Page Heading */}
      <h3 className="weather-title">🏙️ City Population Checker</h3>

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

      <button className="temp-btn" onClick={getPopulation}>
        Get Population
      </button>

      {/* Population Output */}
      {population !== null && (
        <h1 className="temp-result" style={{ color: getPopColor() }}>
          {population.toLocaleString()} people
        </h1>
      )}

      {error && <h2 style={{ color: "red" }}>{error}</h2>}
    </div>
  );
};

export default Population;
