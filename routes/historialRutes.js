// /backend/routes/historialRoutes.js
const express = require("express");
const router = express.Router();
const historialController = require("../controllers/historialcontrollers");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar un historial clínico
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  historialController.registrarHistorial
);

module.exports = router;
