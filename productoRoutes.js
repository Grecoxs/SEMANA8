const express = require("express");
const router = express.Router();
const fs = require("fs");
const { INVENTORY_DB } = require("../config/env");
const verificarAdmin = require("../middlewares/authMiddleware");

// Función para leer la base de datos de productos (JSON)
const leerInventario = () => {
  const data = fs.readFileSync(INVENTORY_DB, "utf-8");
  return JSON.parse(data);
};

// Función para guardar los cambios en el archivo JSON
const guardarInventario = (data) => {
  fs.writeFileSync(INVENTORY_DB, JSON.stringify(data, null, 2), "utf-8");
};

// VENTANILLA 1: Ver el catálogo de productos (Público)
router.get("/", (req, res) => {
  try {
    const productos = leerInventario();
    res.json(productos);
  } catch (error) {
    res.status(500).json({ error: "Error al leer el inventario." });
  }
});

// VENTANILLA 2: Actualizar stock cuando llega el camión (Protegido por el vigilante)
router.post("/", verificarAdmin, (req, res) => {
  const { id, stockNuevo } = req.body;

  if (!id || stockNuevo === undefined || stockNuevo < 0) {
    return res
      .status(400)
      .json({ error: "ID de producto y stock nuevo válido son requeridos." });
  }

  try {
    const productos = leerInventario();
    const productoIndex = productos.findIndex((p) => p.id === id);

    if (productoIndex === -1) {
      return res.status(404).json({ error: "Producto no encontrado." });
    }

    // Sumamos el nuevo stock que llegó a la bodega oculta
    productos[productoIndex].stock += stockNuevo;
    guardarInventario(productos);

    res.json({
      mensaje: "Inventario actualizado con éxito",
      producto: productos[productoIndex],
    });
  } catch (error) {
    res.status(500).json({ error: "Error al procesar el inventario." });
  }
});

module.exports = router;
