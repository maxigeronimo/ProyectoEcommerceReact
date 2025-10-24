import React from "react";
import "../assets/css/Cart.css";

const Cart = ({ cart, setCart, darkMode }) => {
  // Agrupar productos por ID y contar cantidad
  const cartSummary = cart.reduce((acc, product) => {
    const existing = acc.find((item) => item.id === product.id);
    if (existing) existing.quantity += 1;
    else acc.push({ ...product, quantity: 1 });
    return acc;
  }, []);

  // Eliminar un producto
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // Vaciar carrito
  const clearCart = () => setCart([]);

  // Total
  const total = cartSummary.reduce(
    (acc, item) => acc + (item.price || 0) * item.quantity,
    0
  );

  return (
    <div className={`cart ${darkMode ? "dark" : ""}`}>
      <h2>🛒 Carrito de Compras</h2>

      {cart.length === 0 ? (
        <p className="cart-empty">Tu carrito está vacío</p>
      ) : (
        <>
          <ul>
            {cartSummary.map((item) => (
              <li key={item.id} className="cart-item">
                <div className="cart-item-info">
                  {/* Imagen fija para el carrito */}
                  <img
                    src={item.image || "/assets/cart-placeholder.png"}
                    alt={item.title || item.nombreProducto}
                    className="cart-item-img"
                  />
                  <div className="cart-item-text">
                    <p className="cart-item-name">
                      {item.title || item.nombreProducto}
                    </p>
                    <p className="cart-item-quantity">
                      Cantidad: {item.quantity}
                    </p>
                  </div>
                </div>

                <div className="cart-item-actions">
                  <p className="cart-item-price">
                    ${(item.price || 0).toFixed(2)}
                  </p>
                  <button
                    className="button-remove"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="cart-total">
            <p>Total: ${total.toFixed(2)}</p>
          </div>

          <div className="cart-actions">
            <button className="button-clear" onClick={clearCart}>
              Vaciar Carrito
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
