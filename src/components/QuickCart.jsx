import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "../assets/css/QuickCart.css";
import { useCart } from "../contexts/CartContext";
import { FaTrashAlt, FaShoppingCart, FaUndo, FaTimes } from "react-icons/fa"; // Importar íconos de React Icons
import { toast } from "react-toastify"; // Importar Toastify
import "react-toastify/dist/ReactToastify.css"; // Importar los estilos de Toastify

const QuickCart = ({ darkMode }) => {
  const { cart, removeFromCart, clearCart } = useCart();
  const [showTooltip, setShowTooltip] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const tooltipRef = useRef();
  const navigate = useNavigate();

  // Agrupar productos del carrito
  const cartSummary = cart.reduce((acc, item) => {
    const existing = acc.find((i) => i.id === item.id);
    if (existing) existing.quantity += 1;
    else acc.push({ ...item, quantity: 1 });
    return acc;
  }, []);

  // Total del carrito
  const total = cartSummary.reduce(
    (acc, item) => acc + (item.price || 0) * item.quantity,
    0
  );

  // Función para eliminar producto con notificación
  const handleRemoveFromCart = (id, title) => {
    removeFromCart(id);
    toast.success(`${title} ha sido eliminado del carrito!`); // Notificación de éxito
  };

  // Función para vaciar el carrito con notificación
  const handleClearCart = () => {
    if (window.confirm("¿Vaciar el carrito?")) {
      clearCart();
      toast.info("El carrito ha sido vaciado"); // Notificación de información
    }
  };

  const finalizePurchase = () => {
    if (cart.length === 0) return alert("El carrito está vacío.");
    alert("✅ ¡Compra finalizada con éxito!");
    clearCart();
    setShowTooltip(false);
    setDrawerOpen(false);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (tooltipRef.current && !tooltipRef.current.contains(event.target)) {
        setShowTooltip(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleCartClick = (e) => {
    e.preventDefault();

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
      {/* Link al carrito */}
      <Link to="/cart" className="cart-button">
        <FaShoppingCart /> Carrito
      </Link>

      {/* Contador */}
      <span
        className={`cart-count ${darkMode ? "dark" : "light"}`}
        onClick={handleCartClick}
      >
        {cart.length}
      </span>

      {/* Tooltip Desktop */}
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
                  onClick={() => handleRemoveFromCart(item.id, item.title || item.nombreProducto)}
                >
                  <FaTrashAlt />
                </button>
              </div>
            </li>
          ))}
        </ul>

        {cartSummary.length > 0 && (
          <>
            <div className="quick-cart-total">Total: ${total.toFixed(2)}</div>

            <div className="quick-cart-actions">
              <button className="button-clear" onClick={handleClearCart}>
                <FaUndo /> Vaciar
              </button>

              <button className="button-buy" onClick={finalizePurchase}>
                Finalizar Compra
              </button>

              <button className="button-go" onClick={() => navigate("/cart")}>
                Ir al Carrito
              </button>
            </div>
          </>
        )}
      </div>

      {/* Drawer Mobile */}
      <div
        className={`quick-cart-drawer ${darkMode ? "dark" : ""} ${
          drawerOpen ? "open" : ""
        }`}
      >
        <div className="drawer-header">
          <h3>🛒 Carrito</h3>
          <button className="drawer-close" onClick={() => setDrawerOpen(false)}>
            <FaTimes />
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
                onClick={() => handleRemoveFromCart(item.id, item.title || item.nombreProducto)}
              >
                <FaTrashAlt />
              </button>
            </li>
          ))}
        </ul>

        {cartSummary.length > 0 && (
          <>
            <div className="drawer-total">Total: ${total.toFixed(2)}</div>

            <div className="drawer-actions">
              <button className="button-clear" onClick={handleClearCart}>
                <FaUndo /> Vaciar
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

