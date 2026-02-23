import React, { useState } from "react";
import "../components/styles.css";

const colleges = {
  vijayawada: [
    {
      name: "KL University",
      img: "https://images.unsplash.com/photo-1562774053-701939374585"
    },
    {
      name: "SRK College",
      img: "https://images.unsplash.com/photo-1580582932707-520aed937b7b"
    }
  ],
    chennai: [
    {
      name: "Anna University",
      img: "https://images.unsplash.com/photo-1564981797816-1043664bf78d"
    },
    {
      name: "SRM University",
      img: "https://images.unsplash.com/photo-1588075592446-265fd1e7f6e3"
    }
  ],

  "south korea": [
    {
      name: "Seoul National University",
      img: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b"
    },
    {
      name: "KAIST",
      img: "https://images.unsplash.com/photo-1607237138185-eedd9c632b0b"
    }
  ]
};


const Education = () => {
  const [city, setCity] = useState("");

  return (
    <div className="page-container">
      <h3>Colleges in Your City</h3>

      <input
        className="big-input"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value.toLowerCase())}
      />

      <div className="card-container">
  {colleges[city]?.map((c, i) => (
    <div className="card" key={i}>
      <img src={c.img} alt={c.name} />
      <h3>{c.name}</h3>
      <p>Top Institution</p>
    </div>
  ))}
</div>

    </div>
  );
};

export default Education;
