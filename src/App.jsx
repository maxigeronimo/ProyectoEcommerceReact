// src/App.jsx
import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  Navigate,
  useParams,
} from "react-router-dom";

import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import QuickCart from "./components/QuickCart";
import Dashboard from "./components/Dashboard";
import "./assets/css/styles.css";

// ======= COMPONENTE DETALLE PRODUCTO =======
const DetalleProducto = ({ darkMode }) => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);

  React.useEffect(() => {
    fetch(`https://api.mockapi.io/tu-endpoint/productos/${id}`)
      .then((res) => res.json())
      .then((data) => setProducto(data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!producto) return <p>Cargando producto...</p>;

  return (
    <div className={`detalle-producto ${darkMode ? "dark" : "light"}`}>
      <img src={producto.urlImg} alt={producto.nombreProducto} />
      <h2>{producto.nombreProducto}</h2>
      <p>{producto.descripcion}</p>
      <p>
        <strong>Precio:</strong> ${producto.precio}
      </p>
    </div>
  );
};

// ======= RUTA PROTEGIDA =======
const ProtectedRoute = ({ children }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  return user ? children : <Navigate to="/login" replace />;
};

// ======= LOGIN =======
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

// ======= APP PRINCIPAL =======
const App = () => {
  const [cart, setCart] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  const addToCart = (product) => {
    setCart((prevCart) => [...prevCart, product]);
  };

  return (
    <Router>
      <div className={`layout ${darkMode ? "dark" : "light"}`}>
        {/* HEADER */}
        <header className="layout-header">
          <h1>🛍️ Mi eCommerce</h1>

          <nav className="header-controls">
            <Link to="/" className="cart-button">
              Productos
            </Link>

            <QuickCart cart={cart} setCart={setCart} darkMode={darkMode} />

            <Link to="/dashboard" className="cart-button">
              Dashboard
            </Link>

            <button
              className="button-theme cart-button"
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
            >
              {darkMode ? "☀️ Modo Claro" : "🌙 Modo Oscuro"}
            </button>
          </nav>
        </header>

        {/* MAIN */}
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={<ProductList addToCart={addToCart} darkMode={darkMode} />}
            />
            <Route
              path="/producto/:id"
              element={<DetalleProducto darkMode={darkMode} />}
            />
            <Route
              path="/cart"
              element={<Cart cart={cart} setCart={setCart} darkMode={darkMode} />}
            />
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
          </Routes>
        </main>

        {/* FOOTER */}
        <footer className="layout-footer">© 2025 Mi Tienda</footer>
      </div>
    </Router>
  );
};

export default App;
