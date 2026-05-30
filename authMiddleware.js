const jwt = require("jsonwebtoken");
const { STOCK_SECRET } = require("../config/env");

module.exports = (req, res, next) => {
  const authHeader = req.headers["authorization"];

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res
      .status(401)
      .json({ error: "Acceso denegado. Token no proporcionado." });
  }

  const token = authHeader.split(" ")[1];

  try {
    const verificado = jwt.verify(token, STOCK_SECRET);

    if (verificado.rol !== "admin") {
      return res
        .status(403)
        .json({
          error: "Permisos insuficientes. Se requiere rol de Administrador.",
        });
    }

    req.usuario = verificado;
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token inválido o expirado." });
  }
};
