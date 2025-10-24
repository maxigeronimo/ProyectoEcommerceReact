// actualiza el codigo
import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/QuickCart.css";

const QuickCart = ({ cart, setCart, darkMode }) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const tooltipRef = useRef();
  const navigate = useNavigate();

  // 🧮 Agrupar productos del carrito
  const cartSummary = cart.reduce((acc, item) => {
    const existing = acc.find((i) => i.id === item.id);
    if (existing) existing.quantity += 1;
    else acc.push({ ...item, quantity: 1 });
    return acc;
  }, []);

  // 💲 Total del carrito
  const total = cartSummary.reduce(
    (acc, item) => acc + (item.price || 0) * item.quantity,
    0
  );

  // 🧹 Acciones del carrito
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const clearCart = () => {
    if (window.confirm("¿Vaciar el carrito?")) setCart([]);
  };

  const finalizePurchase = () => {
    if (cart.length === 0) return alert("El carrito está vacío.");
    alert("✅ ¡Compra finalizada con éxito!");
    setCart([]);
    setShowTooltip(false);
    setDrawerOpen(false);
  };

  // 🔒 Cerrar tooltip si se hace clic fuera
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setShowTooltip(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 🖱️ Control de clic en el ícono del carrito
  const handleCartClick = (e) => {
    e.preventDefault(); // Evita navegar si se hace clic solo para abrir el tooltip

    if (window.innerWidth <= 769) {
      setDrawerOpen((prev) => !prev);
      setShowTooltip(false);
    } else {
      setShowTooltip((prev) => !prev);
      setDrawerOpen(false);
    }
  };

  return (
    <div className="cart-button-wrapper">
      {/* 🔗 Enlace al carrito */}
      <Link to="/cart" className="cart-button">
      Carrito
      </Link>

      {/* 🔢 Contador interactivo */}
      <span
        className={`cart-count ${darkMode ? "dark" : "light"}`}
        onClick={handleCartClick}
      >
        {cart.length}
      </span>

      {/* 🖥️ Tooltip (Desktop) */}
      <div
        ref={tooltipRef}
        className={`quick-cart ${darkMode ? "dark" : ""} ${
          showTooltip ? "show" : ""
        }`}
      >
        <ul>
          {cartSummary.length === 0 && <li>Carrito vacío</li>}
          {cartSummary.map((item) => (
            <li key={item.id}>
              <div className="quick-cart-item">
                <img
                  src={item.image || "https://placehold.co/40x40"}
                  alt={item.title || item.nombreProducto}
                  className="quick-cart-img"
                />
                <div className="quick-cart-text">
                  <span className="quick-cart-name">
                    {item.title || item.nombreProducto}
                  </span>
                  <span className="quick-cart-qty">
                    {item.quantity} x ${(item.price || 0).toFixed(2)}
                  </span>
                </div>
                <button
                  className="quick-cart-remove"
                  onClick={() => removeItem(item.id)}
                >
                  ✖
                </button>
              </div>
            </li>
          ))}
        </ul>

        {cartSummary.length > 0 && (
          <>
            <div className="quick-cart-total">Total: ${total.toFixed(2)}</div>
            <div className="quick-cart-actions">
              <button className="button-clear" onClick={clearCart}>
                Vaciar
              </button>
              <button className="button-buy" onClick={finalizePurchase}>
                Finalizar Compra
              </button>
              <button
                className="button-go"
                onClick={() => navigate("/cart")}
              >
                Ir al Carrito
              </button>
            </div>
          </>
        )}
      </div>

      {/* 📱 Drawer (Mobile) */}
      <div
        className={`quick-cart-drawer ${darkMode ? "dark" : ""} ${
          drawerOpen ? "open" : ""
        }`}
      >
        <div className="drawer-header">
          <h3>🛒 Carrito</h3>
          <button className="drawer-close" onClick={() => setDrawerOpen(false)}>
            ✖
          </button>
        </div>

        <ul className="drawer-items">
          {cartSummary.length === 0 && <li>Carrito vacío</li>}
          {cartSummary.map((item) => (
            <li className="drawer-item" key={item.id}>
              <img
                src={item.image || "https://placehold.co/50x50"}
                alt={item.title || item.nombreProducto}
                className="drawer-item-img"
              />
              <div className="drawer-item-text">
                <span>{item.title || item.nombreProducto}</span>
                <span>
                  {item.quantity} x ${(item.price || 0).toFixed(2)}
                </span>
              </div>
              <button
                className="drawer-item-remove"
                onClick={() => removeItem(item.id)}
              >
                ✖
              </button>
            </li>
          ))}
        </ul>

        {cartSummary.length > 0 && (
          <>
            <div className="drawer-total">Total: ${total.toFixed(2)}</div>
            <div className="drawer-actions">
              <button className="button-clear" onClick={clearCart}>
                Vaciar
              </button>
              <button className="button-buy" onClick={finalizePurchase}>
                Finalizar Compra
              </button>
              <button
                className="button-go"
                onClick={() => {
                  setDrawerOpen(false);
                  navigate("/cart");
                }}
              >
                Ir al Carrito
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default QuickCart;
