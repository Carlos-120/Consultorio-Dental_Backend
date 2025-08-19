// /backend/routes/pacienteRoutes.js
const express = require("express");
const router = express.Router();
const pacienteController = require("../controllers/pacienteController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar un nuevo paciente
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  pacienteController.registrarPaciente
);
router.get("/buscar/:cedula", pacienteController.buscarPacientePorCedula);
router.get("/resumen/:cedula", pacienteController.resumenPorCedula);
module.exports = router;
