// /backend/controllers/tratamientoController.js
const Tratamiento = require("../models/tratamiento");

exports.registrarTratamiento = async (req, res) => {
  const { nombre, descripcion, costo } = req.body;

  try {
    const nuevoTratamiento = await Tratamiento.create({
      nombre,
      descripcion,
      costo,
    });

    res.status(201).json({
      mensaje: "Tratamiento registrado con éxito",
      tratamiento: nuevoTratamiento,
    });
  } catch (error) {
    console.error("Error al registrar el tratamiento:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
};
exports.obtenerTratamientos = async (req, res) => {
  try {
    const tratamientos = await Tratamiento.findAll(); // Obtener todos los tratamientos
    res.status(200).json(tratamientos);
  } catch (error) {
    console.error("Error al obtener tratamientos:", error);
    res.status(500).json({ mensaje: "Error al obtener los tratamientos" });
  }
};
