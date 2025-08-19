const Cita = require("../models/cita");
const Paciente = require("../models/paciente"); // Asegúrate de que tienes el modelo Paciente

exports.obtenerCitasPorCedula = async (req, res) => {
  const { cedula } = req.params;

  try {
    // Obtener el paciente por cédula
    const paciente = await Paciente.findOne({ where: { cedula } });

    if (!paciente) {
      return res.status(404).json({ mensaje: "Paciente no encontrado" });
    }

    // Obtener todas las citas del paciente
    const citas = await Cita.findAll({
      where: { id_paciente: paciente.id_paciente },
    });

    if (citas.length === 0) {
      return res
        .status(404)
        .json({ mensaje: "No se encontraron citas para este paciente" });
    }

    res.status(200).json(citas);
  } catch (error) {
    console.error("Error al obtener citas:", error);
    res
      .status(500)
      .json({ mensaje: "Error al obtener las citas del paciente" });
  }
};

exports.registrarCita = async (req, res) => {
  const { idPaciente, idDoctor, fecha, hora, motivo, observaciones } = req.body;

  try {
    // Verificar si ya existe una cita para la misma fecha y paciente
    const citaExistente = await Cita.findOne({
      where: { id_paciente: idPaciente, fecha },
    });
    if (citaExistente) {
      return res.status(400).json({
        mensaje: "Ya existe una cita para este paciente en esa fecha.",
      });
    }

    // Crear la nueva cita
    const nuevaCita = await Cita.create({
      id_paciente: idPaciente,
      id_doctor: idDoctor,
      fecha,
      hora,
      motivo,
      observaciones,
    });

    res.status(201).json({
      mensaje: "Cita registrada con éxito",
      cita: nuevaCita,
    });
  } catch (error) {
    console.error("Error al registrar la cita:", error);
    res
      .status(500)
      .json({ mensaje: "Error del servidor, por favor intente más tarde." });
  }
};
exports.obtenerCitas = async (req, res) => {
  try {
    const citas = await Cita.findAll(); // Obtener todas las citas
    res.status(200).json(citas);
  } catch (error) {
    console.error("Error al obtener citas:", error);
    res.status(500).json({ mensaje: "Error al obtener las citas" });
  }
};
exports.obtenerCitasPorPaciente = async (req, res) => {
  const { id_paciente } = req.params;

  try {
    // Obtenemos todas las citas del paciente
    const citas = await Cita.findAll({
      where: { id_paciente }, // Asegúrate de que se filtre por el ID del paciente
    });

    if (citas.length === 0) {
      return res
        .status(404)
        .json({ mensaje: "No se encontraron citas para este paciente" });
    }

    res.status(200).json(citas);
  } catch (error) {
    console.error("Error al obtener las citas:", error);
    res
      .status(500)
      .json({ mensaje: "Error al obtener las citas del paciente" });
  }
};
