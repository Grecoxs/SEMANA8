const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const { STOCK_SECRET } = require("../config/env");

router.post("/login", (req, res) => {
  const { usuario, password } = req.body;

  if (usuario === "admin_mercaoya" && password === "Medellin2026*") {
    const token = jwt.sign(
      { id: "usr-01", usuario: usuario, rol: "admin" },
      STOCK_SECRET,
      { expiresIn: "2h" }
    );
    return res.json({ token });
  }

  return res.status(401).json({ error: "Credenciales inválidas." });
});

module.exports = router;
