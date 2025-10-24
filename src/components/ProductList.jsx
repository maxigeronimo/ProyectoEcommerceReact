import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../assets/css/ProductList.css";

const ProductList = ({ addToCart, darkMode }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = "https://fakestoreapi.com/products?limit=6";

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Error al obtener los productos");

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err.message || "Ocurrió un error inesperado");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading)
    return (
      <div className="loader">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );

  if (error)
    return (
      <div className="error-message">
        <p>⚠️ {error}</p>
        <button onClick={() => window.location.reload()}>Reintentar</button>
      </div>
    );

  return (
    <section className={`product-section ${darkMode ? "dark-mode" : ""}`}>
      <h2 className="section-title">Productos disponibles</h2>

      <div className="product-list">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
              darkMode={darkMode}
            />
          ))
        ) : (
          <p className="no-products">No hay productos disponibles.</p>
        )}
      </div>
    </section>
  );
};

export default ProductList;
