import React from "react";
import "../styles/Search.css";

export default function SearchBar() {
  return (
    <div className="search-container">
      <form className="search-form">
        <input
          type="text"
          placeholder="Entrez le nom d'une ville..."
          className="search-input"
        />
        <button type="submit" className="search-button">
          Rechercher
        </button>
      </form>
    </div>
  );
}
