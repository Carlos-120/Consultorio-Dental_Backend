// /backend/controllers/historialController.js
const HistorialClinico = require("../models/historial_clinico");
const Cita = require("../models/cita");
const Paciente = require("../models/paciente");

exports.registrarHistorial = async (req, res) => {
  const { id_paciente, fecha_registro, diagnostico, notas } = req.body;

  try {
    // Verificar si el paciente existe
    const paciente = await Paciente.findByPk(id_paciente);

    if (!paciente) {
      return res.status(404).json({ mensaje: "Paciente no encontrado" });
    }

    // Crear el historial clínico con la fecha de la cita
    const historial = await HistorialClinico.create({
      id_paciente,
      fecha_registro, // Usamos la fecha de la cita
      diagnostico,
      notas,
    });

    res.status(201).json({
      mensaje: "Historial clínico registrado con éxito",
      historial,
    });
  } catch (error) {
    console.error("Error al registrar el historial clínico:", error);
    res
      .status(500)
      .json({ mensaje: "Error del servidor", error: error.message }); // Agregamos el error detallado
  }
};
