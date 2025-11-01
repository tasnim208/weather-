import React from "react";
import "../styles/Auth.css";

export default function Auth() {
  return (
    <div className="auth-page">
      <h1>S’authentifier</h1>

      <form className="auth-form">
        <input
          type="email" placeholder="Adresse e-mail" className="auth-input"/>
        <input type="password" placeholder="Mot de passe" className="auth-input"/>
        <button type="submit" className="auth-button">Se connecter</button>
      </form>

    </div>
  );
}
