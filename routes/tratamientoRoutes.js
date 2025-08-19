// /backend/routes/tratamientoRoutes.js
const express = require("express");
const router = express.Router();
const tratamientoController = require("../controllers/tratamientoController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar un nuevo tratamiento
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  tratamientoController.registrarTratamiento
);
router.get("/", tratamientoController.obtenerTratamientos);
module.exports = router;
