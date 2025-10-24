import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const DetalleProducto = ({ darkMode }) => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error("No se pudo cargar el producto");
        const data = await res.json();
        setProducto(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchProducto();
  }, [id]);

  if (error) return <p className="error-message">{error}</p>;
  if (!producto) return <p>Cargando producto...</p>;

  return (
    <div className={`detalle-producto ${darkMode ? "dark" : "light"}`}>
      <img src={producto.image} alt={producto.title} />
      <h2>{producto.title}</h2>
      <p>{producto.description}</p>
      <p><strong>Precio:</strong> ${producto.price}</p>
    </div>
  );
};

export default DetalleProducto;
