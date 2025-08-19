// /backend/controllers/detalleTratamientoController.js
const DetalleTratamiento = require("../models/detalle_tratamiento");
const Cita = require("../models/cita");
const Tratamiento = require("../models/tratamiento");

exports.registrarTratamientoEnCita = async (req, res) => {
  const { id_cita, id_tratamiento, observaciones, precio_final } = req.body;

  try {
    // Verificar si la cita y el tratamiento existen
    const cita = await Cita.findByPk(id_cita);
    if (!cita) {
      return res.status(404).json({ mensaje: "Cita no encontrada" });
    }

    const tratamiento = await Tratamiento.findByPk(id_tratamiento);
    if (!tratamiento) {
      return res.status(404).json({ mensaje: "Tratamiento no encontrado" });
    }

    // Crear el detalle del tratamiento en la cita
    const nuevoDetalle = await DetalleTratamiento.create({
      id_cita,
      id_tratamiento,
      observaciones,
      precio_final,
    });

    res.status(201).json({
      mensaje: "Tratamiento registrado en la cita con éxito",
      detalle: nuevoDetalle,
    });
  } catch (error) {
    console.error("Error al registrar el tratamiento en la cita:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
};
