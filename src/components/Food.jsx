import React, { useState } from "react";
import "../components/styles.css";

const recipes = {
  biryani: [
   { name: "Basmati Rice", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400" },
    { name: "Raw Chicken", img: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Spices", img: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&q=80&w=400&v=1" }
  ],

  dosa: [
    { name: "White Rice", img: "https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Urad Dal", img: "https://images.unsplash.com/photo-1626074353765-517a681e40be?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Salt", img: "https://images.unsplash.com/photo-1621431604018-86a076722247?auto=format&fit=crop&q=80&w=400&v=1" }
  ],

  pizza: [
    { name: "Pizza Dough", img: "https://images.unsplash.com/photo-1556292324-42b78759529b?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Mozzarella", img: "https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Tomato Sauce", img: "https://images.unsplash.com/photo-1603052875302-d376b7c0638a?auto=format&fit=crop&q=80&w=400&v=1" }
  ],

  burger: [
    { name: "Burger Bun", img: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Raw Beef Patty", img: "https://images.unsplash.com/photo-1588168333986-5078d3ae3976?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Cheddar Cheese", img: "https://images.unsplash.com/photo-1618160702438-9b02ab6515c9?auto=format&fit=crop&q=80&w=400&v=1" }
  ],

  pasta: [
    { name: "Raw Pasta", img: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Heavy Cream", img: "https://images.unsplash.com/photo-1550583724-b26cc28df5f1?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Garlic", img: "https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&q=80&w=400&v=1" }
  ],

  sushi: [
    { name: "Seaweed", img: "https://images.unsplash.com/photo-1605333396915-47ed6b68a00e?auto=format&fit=crop&q=80&w=400&v=1" },
    { name: "Raw Salmon", img: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?auto=format&fit=crop&q=80&w=400&v=1" },
   { name: "Avocado", img: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?q=80&w=500" },
  ]
};

const Food = () => {
  const [dish, setDish] = useState("");

  return (
    <div className="page-container">
      <h3>Food Recipes</h3>

      <input
        className="big-input"
        placeholder="Type biryani, dosa, pizza, burger, pasta, sushi"
        value={dish}
        onChange={(e) => setDish(e.target.value.toLowerCase())}
      />

      {recipes[dish] ? (
        <>
          <h2 style={{ textAlign: "center", textTransform: "uppercase", color: "white" }}>{dish}</h2>
          <div className="card-container">
            {recipes[dish].map((item, i) => (
              <div className="card" key={i}>
                <img src={item.img} alt={item.name} />
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </>
      ) : dish ? (
        <p style={{ textAlign: "center", color: "white" }}>No recipe found for "{dish}"</p>
      ) : null}
    </div>
  );
};

export default Food;