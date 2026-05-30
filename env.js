require("dotenv").config();

const PORT = process.env.PORT || 8080;
const NODE_ENV = process.env.NODE_ENV || "development";
const STOCK_SECRET = process.env.STOCK_SECRET;
const INVENTORY_DB = process.env.INVENTORY_DB || "./data/productos.json";

// REGLA DE BLOQUEO CORPORATIVO
if (NODE_ENV === "production") {
  if (
    !STOCK_SECRET ||
    STOCK_SECRET === "clave_por_defecto_123" ||
    STOCK_SECRET.length < 8
  ) {
    console.error(
      `❌ [ERROR CRÍTICO DE SEGURIDAD]: STOCK_SECRET no es seguro para producción.`
    );
    console.error(`🔒 Invocando Bloqueo Corporativo del inventario...`);
    process.exit(1); // Apaga el servidor inmediatamente
  }
}

module.exports = {
  PORT,
  NODE_ENV,
  STOCK_SECRET: STOCK_SECRET || "clave_temporal_desarrollo",
  INVENTORY_DB,
};
