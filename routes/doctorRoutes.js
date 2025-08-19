// /backend/routes/doctorRoutes.js
const express = require("express");
const router = express.Router();
const doctorController = require("../controllers/doctorController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta para registrar un nuevo doctor
router.post(
  "/register",
  verificarRol(["admin", "doctor", "secretaria"]),
  doctorController.registrarDoctor
);
router.get("/", doctorController.obtenerDoctores);
router.get("/", doctorController.list);
module.exports = router;
