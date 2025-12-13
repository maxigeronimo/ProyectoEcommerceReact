// src/components/Layout.jsx
import React from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "../assets/css/Layout.css";

// Contextos
import { useCart } from "../contexts/CartContext";
import { useAuth } from "../contexts/AuthContext";

const Layout = ({ children, toggleTheme, theme }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cart } = useCart();
  const { isAuthenticated, logout } = useAuth();

  const cartCount = cart.length;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={`layout ${theme}`}>
      {/* HEADER */}
      <header className="layout-header">
        <div className="header-content">
          <div className="logo">
            <NavLink to="/">🛍️ Mi eCommerce</NavLink>
          </div>

          <nav className="header-controls">
            <NavLink
              to="/"
              className={({ isActive }) => `button ${isActive ? "active" : ""}`}
            >
              Productos
            </NavLink>

            {/* CARRITO (solo accesible si hay sesión) */}
            <NavLink
              to={isAuthenticated ? "/cart" : "/login"}
              className={({ isActive }) => `button ${isActive ? "active" : ""}`}
            >
              Carrito ({cartCount})
            </NavLink>

            {/* DASHBOARD (solo con sesión) */}
            <NavLink
              to={isAuthenticated ? "/dashboard" : "/login"}
              className={({ isActive }) => `button ${isActive ? "active" : ""}`}
            >
              Dashboard
            </NavLink>

            {/* BOTÓN LOGIN / LOGOUT */}
            {!isAuthenticated ? (
              <button
                className="button"
                onClick={() => navigate("/login")}
              >
                Iniciar sesión
              </button>
            ) : (
              <button className="button" onClick={handleLogout}>
                Cerrar sesión
              </button>
            )}

            {/* CAMBIO DE TEMA */}
            <button
              className="button-theme"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
            >
              {theme === "light" ? "🌙 Modo Oscuro" : "☀️ Modo Claro"}
            </button>
          </nav>
        </div>
      </header>

      {/* MAIN con animación */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          className="main"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4, ease: "easeInOut" }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {/* FOOTER */}
      <footer className="layout-footer">
        <p>© 2025 Mi Tienda Online</p>
      </footer>
    </div>
  );
};

export default Layout;

