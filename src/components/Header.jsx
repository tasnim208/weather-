import React, { useState, useEffect } from "react";
import "../styles/header.css";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "#1e1e1e" : "#ffffff";
  }, [darkMode]);

  const weather = {
    ville: "Bizerte",
    temperature: "45°C",
  };

  const styleBizerte = {
    color: "white",
    backgroundColor: "pink",
    boxShadow: "2px 2px 2px black",
  };

  const styleSoussa = {
    color: "white",
    backgroundColor: "green",
    boxShadow: "2px 2px 2px black",
  };

  return (
    <header className={darkMode ? "dark-header" : "light-header"}>
      <h1 className="header-title">☀️ My Weather App</h1>
      <h2 className="header-date">📅 28/10/2025</h2>
      <h3
        style={weather.ville === "Bizerte" ? styleBizerte : styleSoussa}
      >
        {weather.ville}
      </h3>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️" : "🌙"}
      </button>
    </header>
  );
}
