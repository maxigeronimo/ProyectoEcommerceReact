import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../assets/css/ProductList.css";
import { useCart } from "../contexts/CartContext"; // ✅ import para agregar al carrito
import { FaCartPlus } from "react-icons/fa"; // Importar íconos de React Icons
import { toast, ToastContainer } from "react-toastify"; // Importar Toastify
import "react-toastify/dist/ReactToastify.css"; // Importar estilos de Toastify

const ProductList = ({ darkMode }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart(); // ✅ obtenemos función del contexto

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

  const handleAddToCart = (product) => {
    addToCart(product); // Llamar a la función de contexto para agregar al carrito
    toast.success(`${product.title} ha sido añadido al carrito!`); // Notificación de éxito
  };

  return (
    <section className={`product-section ${darkMode ? "dark-mode" : ""}`}>
      <h2 className="section-title">Productos disponibles</h2>

      <div className="product-list">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              darkMode={darkMode}
              addToCart={handleAddToCart} // Pasamos la función que maneja el toast
            />
          ))
        ) : (
          <p className="no-products">No hay productos disponibles.</p>
        )}
      </div>

      {/* Contenedor de Toastify para mostrar las notificaciones */}
      <ToastContainer />
    </section>
  );
};

export default ProductList;
