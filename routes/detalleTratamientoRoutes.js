// /backend/routes/detalleTratamientoRoutes.js
const express = require("express");
const router = express.Router();
const detalleTratamientoController = require("../controllers/detalleTratamientoController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar un tratamiento en una cita
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  detalleTratamientoController.registrarTratamientoEnCita
);

module.exports = router;
