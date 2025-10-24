import React from "react";

const Login = () => {
  const handleLogin = () => {
    localStorage.setItem("user", JSON.stringify({ nombre: "Admin" }));
    window.location.href = "/dashboard";
  };

  return (
    <div className="login-page">
      <h2>Iniciar sesión</h2>
      <button className="button" onClick={handleLogin}>
        Entrar como Admin
      </button>
    </div>
  );
};

export default Login;
