import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";  // Importar los estilos de Toastify

const Dashboard = () => {
  const [productos, setProductos] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "https://fakestoreapi.com/products?limit=6";

  const fetchProductos = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setProductos(data);
    } catch (err) {
      toast.error("Error al obtener los productos.");
    }
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await fetch(`${API_URL}/${editingId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        toast.success("Producto actualizado con éxito");
      } else {
        await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        });
        toast.success("Producto agregado con éxito");
      }
      setForm({ title: "", description: "", price: "" });
      setEditingId(null);
      fetchProductos();
    } catch (err) {
      toast.error("Error al guardar el producto.");
    }
  };

  const handleEdit = (producto) => {
    setForm({
      title: producto.title,
      description: producto.description,
      price: producto.price,
    });
    setEditingId(producto.id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("¿Eliminar este producto?")) return;
    try {
      await fetch(`${API_URL}/${id}`, { method: "DELETE" });
      toast.success("Producto eliminado con éxito");
      fetchProductos();
    } catch (err) {
      toast.error("Error al eliminar el producto.");
    }
  };

  const handleLogout = () => {
    if (window.confirm("¿Cerrar sesión?")) {
      localStorage.removeItem("user");
      window.location.href = "/";
    }
  };

  return (
    <motion.div
      className="dashboard"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <h2>📊 Panel de Administración</h2>
      <button className="button logout-btn" onClick={handleLogout}>
        🚪 Cerrar sesión
      </button>

      <form className="dashboard-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nombre del producto"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />
        <input
          type="text"
          placeholder="Descripción"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          required
        />
        <input
          type="number"
          placeholder="Precio"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          required
        />
        <button type="submit" className="button">
          {editingId ? "Actualizar Producto" : "Agregar Producto"}
        </button>
      </form>

      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {productos.map((p) => (
            <tr key={p.id}>
              <td>{p.title}</td>
              <td>{p.description}</td>
              <td>${p.price}</td>
              <td>
                <button className="button" onClick={() => handleEdit(p)}>✏️</button>
                <button className="button delete-btn" onClick={() => handleDelete(p.id)}>🗑️</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Notificaciones */}
      <ToastContainer />
    </motion.div>
  );
};

export default Dashboard;
