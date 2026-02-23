import React from "react";
import { Link } from "react-router-dom";

const Master = () => {
  return (
    <nav className="head">
      <Link to="/">🏠 Home</Link>
      <Link to="/temperature">🌡️ Weather</Link>
      <Link to="/population">👥 Population</Link>
      <Link to="/water">🌊 Water</Link>
      <Link to="/education">🎓 Education</Link>
      <Link to="/food">🥘 Food</Link>
    </nav>
  );
};

export default Master;
