import React from "react";
import "../assets/css/Cart.css";
import { useCart } from "../contexts/CartContext";
import { FaTrashAlt, FaShoppingCart, FaUndo } from "react-icons/fa"; // Importamos los íconos de React Icons
import { toast } from "react-toastify"; // Importamos Toastify
import "react-toastify/dist/ReactToastify.css"; // Importamos los estilos de Toastify

const Cart = ({ darkMode }) => {
  const { cart, removeFromCart, clearCart } = useCart();

  // Agrupar productos por ID y contar cantidad
  const cartSummary = cart.reduce((acc, product) => {
    const existing = acc.find((item) => item.id === product.id);
    if (existing) existing.quantity += 1;
    else acc.push({ ...product, quantity: 1 });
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
    if (window.confirm("¿Estás seguro de que deseas vaciar el carrito?")) {
      clearCart();
      toast.info("El carrito ha sido vaciado"); // Notificación de información
    }
  };

  return (
    <div className={`cart ${darkMode ? "dark" : ""}`}>
      <h2><FaShoppingCart /> 🛒 Carrito de Compras</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">Tu carrito está vacío</p>
      ) : (
        <>
          <ul>
            {cartSummary.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  {/* Imagen del producto */}
                  <img
                    src={item.image || "/assets/cart-placeholder.png"}
                    alt={item.title || item.nombreProducto}
                    className="cart-item-img"
                  />

                  <div className="cart-item-text">
                    <p className="cart-item-name">
                      {item.title || item.nombreProducto}
                    </p>
                    <p className="cart-item-quantity">Cantidad: {item.quantity}</p>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <p className="cart-item-price">
                    ${(item.price || 0).toFixed(2)}
                  </p>

                  <button
                    className="button-remove"
                    onClick={() => handleRemoveFromCart(item.id, item.title || item.nombreProducto)}
                  >
                    <FaTrashAlt /> Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <p>Total: ${total.toFixed(2)}</p>
          </div>

          <div className="cart-actions">
            <button className="button-clear" onClick={handleClearCart}>
              <FaUndo /> Vaciar Carrito
            </button>
            <button
              className="button-buy"
              onClick={() => alert("¡Compra finalizada con éxito!")}
            >
              Finalizar Compra
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
