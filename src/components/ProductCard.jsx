import React, { useState } from "react";
import "../assets/css/ProductCard.css";

const ProductCard = ({ product, addToCart, darkMode }) => {
  const [imageLoaded, setImageLoaded] = useState(false);

  return (
    <div className={`product-card ${darkMode ? "dark-mode" : ""}`}>
      <div className="product-image-wrapper">
        {!imageLoaded && (
          <div
            className={`image-placeholder ${
              darkMode ? "placeholder-dark" : ""
            }`}
          ></div>
        )}

        <img
          src={product.image || product.urlImg}
          alt={product.name || product.nombreProducto}
          className={`product-image ${imageLoaded ? "visible" : "hidden"}`}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
        />
      </div>

      <h3 className="product-title">
        {product.name || product.nombreProducto}
      </h3>
      <p className="product-description">
        {product.description || product.descripcion}
      </p>
      <p className="product-price">${product.price || product.precio}</p>

      <button
        className="button-add"
        onClick={() => addToCart(product)}
      >
        Agregar al carrito
      </button>
    </div>
  );
};

export default ProductCard;

