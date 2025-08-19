const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const verificarRol = require("../middlewares/authMiddleware");

// Ruta de login
router.post("/login", authController.login);
router.post("/register", verificarRol(["admin"]), authController.registrar);

module.exports = router;
