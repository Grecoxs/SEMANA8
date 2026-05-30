const express = require("express");
const cors = require("cors");
const PORT = process.env.PORT || 8080;
const authRoutes = require("./routes/auth");
const productoRoutes = require("./routes/productosRoutes");

const app = express();

// Middlewares globales de seguridad y datos
app.use(cors());
app.use(express.json());

// Rutas modulares de la API
app.use("/api/auth", authRoutes);
app.use("/api/productos", productoRoutes);

// INTERFAZ DE DECORACIÓN - HOME DE LA API (AL FINAL)
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>MercaoYa API - Dashboard Corporativo</title>
        <style>
            :root {
                --bg-color: #0b0f19;
                --card-bg: #111827;
                --accent-color: #10b981;
                --text-color: #f3f4f6;
                --text-muted: #9ca3af;
            }
            body {
                font-family: 'Segoe UI', Arial, sans-serif;
                background-color: var(--bg-color);
                color: var(--text-color);
                margin: 0;
                display: flex;
                justify-content: center;
                align-items: center;
                min-height: 100vh;
            }
            .container {
                background: var(--card-bg);
                padding: 2.5rem;
                border-radius: 16px;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
                border: 1px solid #1f2937;
                max-width: 550px;
                width: 100%;
                text-align: center;
            }
            .logo {
                font-size: 2.5rem;
                font-weight: bold;
                color: var(--accent-color);
                margin-bottom: 0.5rem;
            }
            .subtitle {
                color: var(--text-muted);
                font-size: 1rem;
                margin-bottom: 2rem;
            }
            .status-badge {
                display: inline-block;
                background: rgba(16, 185, 129, 0.1);
                color: var(--accent-color);
                padding: 0.5rem 1rem;
                border-radius: 50px;
                font-weight: 600;
                font-size: 0.85rem;
                margin-bottom: 2rem;
                border: 1px solid rgba(16, 185, 129, 0.2);
            }
            .endpoints {
                text-align: left;
                background: #070a12;
                padding: 1.2rem;
                border-radius: 8px;
                font-family: monospace;
                border: 1px solid #111827;
            }
            .endpoint-item {
                margin-bottom: 0.8rem;
                font-size: 0.9rem;
            }
            .method {
                font-weight: bold;
                padding: 2px 6px;
                border-radius: 4px;
                margin-right: 8px;
                font-size: 0.8rem;
            }
            .get { background: #2563eb; color: #fff; }
            .post { background: #d97706; color: #fff; }
            .url { color: #34d399; }
            footer {
                margin-top: 2rem;
                font-size: 0.8rem;
                color: var(--text-muted);
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="logo">🚀 MercaoYa Backend</div>
            <div class="subtitle">Automatización Ultra-Rápida para Bodegas Ocultas</div>
            <div class="status-badge">● API OPERATIVA EN PRODUCTION MODE</div>
            <div class="endpoints">
                <div class="endpoint-item">
                    <span class="method get">GET</span> <span class="url">/api/productos</span>
                </div>
                <div class="endpoint-item" style="margin-top: 12px;">
                    <span class="method post">POST</span> <span class="url">/api/auth/login</span>
                </div>
                <div class="endpoint-item" style="margin-top: 12px;">
                    <span class="method post">POST</span> <span class="url">/api/productos</span>
                </div>
            </div>
            <footer>
                Módulo Seguro &copy; 2026 - Medellín, Colombia. Listo para Inversión.
            </footer>
        </div>
    </body>
    </html>
  `);
});

// Inicialización del servidor
app.listen(PORT, () => {
  console.log(`==================================================`);
  console.log(`🚀 MercaoYa Backend operando en Modo Desarrollo`);
  console.log(`📦 Escuchando dinámicamente en el puerto: ${PORT}`);
  console.log(`==================================================`);
});
