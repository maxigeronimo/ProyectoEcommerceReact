// src/contexts/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

// Crear contexto de autenticación
const AuthContext = createContext();

// Hook para usar AuthContext
export const useAuth = () => useContext(AuthContext);

// Provider que envuelve la app
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Recuperar usuario de localStorage al iniciar
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Función para iniciar sesión
  const login = (username = "Admin") => {
    const userData = { name: username };
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  // Función para cerrar sesión
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
