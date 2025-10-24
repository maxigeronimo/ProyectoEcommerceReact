// src/components/Layout.jsx
import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import "../assets/css/Layout.css";

const Layout = ({ children, toggleTheme, theme, cartCount = 0 }) => {
  const location = useLocation();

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

            <NavLink
              to="/cart"
              className={({ isActive }) => `button ${isActive ? "active" : ""}`}
            >
              Carrito ({cartCount})
            </NavLink>

            <NavLink
              to="/dashboard"
              className={({ isActive }) => `button ${isActive ? "active" : ""}`}
            >
              Dashboard
            </NavLink>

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
