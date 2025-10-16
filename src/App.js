import React, { useState } from "react";
import "./App.css"; // Importamos estilos

// 🔹 Componente principal
function App() {
  // ✅ Estado inicial con algunos productos
  const [productos, setProductos] = useState([
    { id: 1, nombre: "Camisa", precio: 40000, estado: "Disponible" },
    { id: 2, nombre: "Pantalón", precio: 60000, estado: "Agotado" },
    { id: 3, nombre: "Zapatos", precio: 120000, estado: "Disponible" },
  ]);

  // ✅ Estados para los inputs del formulario
  const [nombre, setNombre] = useState("");
  const [precio, setPrecio] = useState("");

  // 🔸 Función para agregar un nuevo producto
  const agregarProducto = () => {
    // Validamos que no esté vacío
    if (nombre.trim() === "" || precio.trim() === "") {
      alert("Por favor ingresa un nombre y precio.");
      return;
    }

    // Creamos un nuevo producto con id único
    const nuevoProducto = {
      id: productos.length + 1,
      nombre,
      precio: parseFloat(precio),
      estado: "Disponible",
    };

    // Actualizamos la lista (copiamos lo anterior + lo nuevo)
    setProductos([...productos, nuevoProducto]);

    // Limpiamos los campos del formulario
    setNombre("");
    setPrecio("");
  };

  // 🔸 Función para eliminar producto
  const eliminarProducto = (id) => {
    const nuevaLista = productos.filter((p) => p.id !== id);
    setProductos(nuevaLista);
  };

  return (
    <div className="contenedor">
      <h1>🛍️ Gestor de Productos</h1>
      <p>Agrega y gestiona tus productos fácilmente.</p>

      {/* 🔹 Formulario para agregar producto */}
      <div className="formulario">
        <input
          type="text"
          placeholder="Nombre del producto"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <button onClick={agregarProducto}>Agregar</button>
      </div>

      {/* 🔹 Lista de productos */}
      <ul>
        {productos.map((prod) => (
          <li key={prod.id}>
            <strong>{prod.nombre}</strong> - ${prod.precio} -{" "}
            <em>{prod.estado}</em>
            <button
              className="eliminar"
              onClick={() => eliminarProducto(prod.id)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
