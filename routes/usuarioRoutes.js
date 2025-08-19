const express = require("express");
const router = express.Router();
const Usuario = require("../models/usuario"); // Asegúrate de que esta ruta sea correcta

// POST /api/register
router.post("/register", async (req, res) => {
  const { correo, password, rol } = req.body;

  try {
    if (!correo || !password || !rol) {
      return res
        .status(400)
        .json({ mensaje: "Todos los campos son obligatorios" });
    }

    const existe = await Usuario.findOne({ where: { correo } });
    if (existe) {
      return res.status(400).json({ mensaje: "El correo ya está registrado" });
    }

    const nuevoUsuario = await Usuario.create({ correo, password, rol });
    res.status(201).json({
      mensaje: "Usuario registrado exitosamente",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    console.error("❌ Error al registrar usuario:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
});

module.exports = router;
