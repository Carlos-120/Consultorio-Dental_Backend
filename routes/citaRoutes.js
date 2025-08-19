// /backend/routes/citaRoutes.js
const express = require("express");
const router = express.Router();
const citaController = require("../controllers/citaController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar una nueva cita
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  citaController.registrarCita
);
router.get("/", citaController.obtenerCitas);
router.get("/por-cedula/:cedula", citaController.obtenerCitasPorCedula);

module.exports = router;
