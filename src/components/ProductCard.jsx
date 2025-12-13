import React, { useState } from "react";
import "../assets/css/ProductCard.css";
import { useCart } from "../contexts/CartContext.jsx"; // 🔹 importar contexto
import { FaCartPlus } from "react-icons/fa"; // Importamos React Icons
import { toast } from "react-toastify"; // Importamos Toastify
import "react-toastify/dist/ReactToastify.css"; // Estilos de Toastify

const ProductCard = ({ product, darkMode }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const { addToCart } = useCart(); // 🔹 usar contexto directamente

  const handleAddToCart = () => {
    addToCart(product); // Llamamos a la función del contexto para agregar al carrito
    toast.success(`${product.title || product.nombreProducto} ha sido agregado al carrito!`); // Notificación de éxito
  };

  return (
    <div className={`product-card ${darkMode ? "dark-mode" : ""}`}>
      <div className="product-image-wrapper">
        {!imageLoaded && (
          <div
            className={`image-placeholder ${darkMode ? "placeholder-dark" : ""}`}
          ></div>
        )}

        <img
          src={product.image || product.urlImg}
          alt={product.title || product.nombreProducto}
          className={`product-image ${imageLoaded ? "visible" : "hidden"}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
      </div>

      <h3 className="product-title">
        {product.title || product.nombreProducto}
      </h3>

      <p className="product-description">
        {product.description || product.descripcion}
      </p>

      <p className="product-price">
        ${product.price || product.precio}
      </p>

      <button
        className="button-add"
        onClick={handleAddToCart} // Usamos la función con notificación
        aria-label={`Agregar ${product.title || product.nombreProducto} al carrito`} // ARIA para accesibilidad
      >
        <FaCartPlus /> Agregar al carrito
      </button>
    </div>
  );
};

export default ProductCard;

