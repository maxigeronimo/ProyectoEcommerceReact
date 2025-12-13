// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import "../assets/css/styles.css";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  // Si en el futuro quieres hacer login con usuario/contraseña:
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123");

  const handleLogin = () => {
    // Llama al login del AuthContext
    login(username, password);

    // Redirige correctamente
    navigate("/dashboard");
  };

  return (
    <div className="login-page">
      <h2>Iniciar sesión</h2>

      {/* Inputs opcionales para login futuro */}
      <input
        type="text"
        className="login-input"
        placeholder="Usuario"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        className="login-input"
        placeholder="Contraseña"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="button" onClick={handleLogin}>
        Entrar como Admin
      </button>
    </div>
  );
};

export default Login;
