import React, { useState } from "react";

const waterBodies = {
  chennai: [
    { name: "Bay of Bengal", img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e" },
    { name: "Cooum River", img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470" }
  ],
  hyderabad: [
    { name: "Hussain Sagar Lake", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee" },
    { name: "Osman Sagar", img: "https://images.unsplash.com/photo-1500534623283-312aade485b7" }
  ]
};

const Water = () => {
  const [city, setCity] = useState("");

  return (
    <div className="page-container">
      <h3 className="weather-title">🌊 Water Bodies Explorer</h3>
      <input
        className="big-input"
        placeholder="Try 'chennai' or 'hyderabad'..."
        onChange={(e) => setCity(e.target.value.toLowerCase())}
      />

      <div className="card-container">
        {waterBodies[city]?.map((water, index) => (
          <div className="card" key={index}>
            <img src={water.img} alt={water.name} />
            <h3>{water.name}</h3>
            <p>Natural Landmark</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Water;