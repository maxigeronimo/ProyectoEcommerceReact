import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import "../assets/css/ProductList.css"; // Usamos el mismo archivo de estilos
import { useCart } from "../contexts/CartContext"; // Para agregar al carrito
import { toast, ToastContainer } from "react-toastify"; // Para las notificaciones
import "react-toastify/dist/ReactToastify.css"; // Estilos de Toastify

const TiendaVirtual = ({ darkMode }) => {
  const [products, setProducts] = useState([]);  // Estado para los productos
  const [filteredProducts, setFilteredProducts] = useState([]); // Productos filtrados
  const [loading, setLoading] = useState(true);   // Estado para saber si estamos cargando
  const [error, setError] = useState(null);       // Estado para los errores
  const [searchTerm, setSearchTerm] = useState(""); // Término de búsqueda
  const [currentPage, setCurrentPage] = useState(1);  // Página actual
  const [productsPerPage, setProductsPerPage] = useState(12); // Productos por página
  const { addToCart } = useCart();                // Usamos el contexto para agregar productos al carrito

  const API_URL = "https://fakestoreapi.com/products";  // URL de la API de FakeStore

  useEffect(() => {
    // Función que obtiene los productos
    const fetchProducts = async () => {
      try {
        setLoading(true);  // Empieza la carga de productos
        setError(null);     // Limpia cualquier error previo

        const response = await fetch(API_URL);  // Llamada a la API
        if (!response.ok) throw new Error("Error al obtener los productos");

        const data = await response.json();  // Los datos que nos devuelve la API
        setProducts(data);  // Guardamos los productos en el estado
        setFilteredProducts(data); // Inicializamos los productos filtrados

      } catch (err) {
        setError(err.message || "Ocurrió un error inesperado");  // Si ocurre un error, lo mostramos
      } finally {
        setLoading(false);  // Finaliza la carga
      }
    };

    fetchProducts();  // Llamamos a la función para obtener los productos
  }, []);  // Solo se ejecuta una vez al montar el componente

  // Función para manejar la búsqueda de productos
  const handleSearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setSearchTerm(searchTerm);
    if (searchTerm === "") {
      setFilteredProducts(products);  // Si la búsqueda está vacía, mostramos todos los productos
    } else {
      setFilteredProducts(
        products.filter(
          (product) =>
            product.title.toLowerCase().includes(searchTerm) ||
            product.category.toLowerCase().includes(searchTerm)
        )
      );
    }
  };

  // Función para manejar el cambio de página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Calcular los productos a mostrar en la página actual
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);

  // Función para agregar productos al carrito
  const handleAddToCart = (product) => {
    addToCart(product);  // Llamamos a la función de contexto para agregar al carrito
    toast.success(`${product.title} ha sido añadido al carrito!`);  // Notificación de éxito
  };

  if (loading) {  // Si está cargando los productos
    return (
      <div className="loader">
        <div className="spinner"></div>
        <p>Cargando productos...</p>
      </div>
    );
  }

  if (error) {  // Si ocurre un error
    return (
      <div className="error-message">
        <p>⚠️ {error}</p>
        <button onClick={() => window.location.reload()}>Reintentar</button>
      </div>
    );
  }

  return (
    <section className={`product-section ${darkMode ? "dark-mode" : ""}`}>
      <h2 className="section-title">Productos disponibles</h2>

      {/* Barra de búsqueda */}
      <input
        type="text"
        placeholder="Buscar por nombre o categoría"
        value={searchTerm}
        onChange={handleSearch}
        className="search-input"
      />

      <div className="product-list">
        {currentProducts.length > 0 ? (
          currentProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              darkMode={darkMode}
              addToCart={handleAddToCart}  // Pasamos la función para agregar al carrito
            />
          ))
        ) : (
          <p className="no-products">No hay productos disponibles.</p>  // Mensaje si no hay productos
        )}
      </div>

      {/* Paginación */}
      <div className="pagination">
        {Array.from({ length: Math.ceil(filteredProducts.length / productsPerPage) }, (_, index) => (
          <button
            key={index}
            onClick={() => paginate(index + 1)}
            className={`page-btn ${currentPage === index + 1 ? "active" : ""}`}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* Contenedor de Toastify para mostrar las notificaciones */}
      <ToastContainer />
    </section>
  );
};

export default TiendaVirtual;
