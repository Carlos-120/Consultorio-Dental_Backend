// /backend/controllers/pacienteController.js
const Paciente = require("../models/paciente");

const {
  HistorialClinico,
  Cita,
  Doctor,
  DetalleTratamiento,
  Tratamiento,
} = require("../models");

exports.resumenPorCedula = async (req, res) => {
  try {
    const { cedula } = req.params;

    const paciente = await Paciente.findOne({ where: { cedula } });
    if (!paciente)
      return res.status(404).json({ mensaje: "Paciente no encontrado" });

    const historiales = await HistorialClinico.findAll({
      where: { id_paciente: paciente.id_paciente },
      order: [
        ["fecha_registro", "DESC"],
        ["id_historial", "DESC"],
      ],
      attributes: ["id_historial", "fecha_registro", "diagnostico", "notas"],
    });

    const citas = await Cita.findAll({
      where: { id_paciente: paciente.id_paciente },
      order: [
        ["fecha", "DESC"],
        ["hora", "DESC"],
        ["id_cita", "DESC"],
      ],
      attributes: [
        "id_cita",
        "fecha",
        "hora",
        "motivo",
        "estado",
        "observaciones",
      ],
      include: [
        {
          model: Doctor,
          as: "doctor",
          attributes: [
            "id_doctor",
            "nombre",
            "apellido",
            "especialidad",
            "telefono",
            "correo",
          ],
        },
        {
          model: DetalleTratamiento,
          as: "detalles",
          attributes: ["id_detalle", "observaciones", "precio_final"],
          include: [
            {
              model: Tratamiento,
              as: "tratamiento",
              attributes: ["id_tratamiento", "nombre", "descripcion", "costo"],
            },
          ],
        },
      ],
    });

    // Doctores únicos que lo atendieron
    const map = new Map();
    for (const c of citas) {
      if (c.doctor && !map.has(c.doctor.id_doctor))
        map.set(c.doctor.id_doctor, c.doctor);
    }
    const doctoresAtendieron = Array.from(map.values());

    res.json({ paciente, historiales, citas, doctoresAtendieron });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: "Error al obtener resumen del paciente" });
  }
};
exports.registrarPaciente = async (req, res) => {
  const {
    nombre,
    apellido,
    genero,
    cedula,
    fecha_nacimiento,
    telefono,
    correo,
    direccion,
  } = req.body;

  try {
    // Verificar si todos los campos obligatorios están presentes
    if (!nombre || !apellido || !genero || !cedula || !fecha_nacimiento) {
      return res
        .status(400)
        .json({ mensaje: "Todos los campos son obligatorios" });
    }

    // Validación de formato de correo (si es necesario)
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (correo && !emailRegex.test(correo)) {
      return res.status(400).json({ mensaje: "Correo inválido" });
    }

    // Validación de la fecha de nacimiento
    if (isNaN(new Date(fecha_nacimiento).getTime())) {
      return res.status(400).json({ mensaje: "Fecha de nacimiento inválida" });
    }

    // Verificar si la cédula ya está registrada
    const pacienteExistente = await Paciente.findOne({ where: { cedula } });
    if (pacienteExistente) {
      return res.status(400).json({ mensaje: "La cédula ya está registrada." });
    }

    // Crear el nuevo paciente
    const nuevoPaciente = await Paciente.create({
      nombre,
      apellido,
      genero,
      cedula,
      fecha_nacimiento,
      telefono,
      correo,
      direccion,
    });

    res.status(201).json({
      mensaje: "Paciente registrado con éxito",
      paciente: nuevoPaciente,
    });
  } catch (error) {
    console.error("Error al registrar paciente:", error);
    // Manejo de errores detallado
    res
      .status(500)
      .json({ mensaje: "Error del servidor, por favor intente más tarde." });
  }
};

exports.buscarPacientePorCedula = async (req, res) => {
  const { cedula } = req.params;

  try {
    const paciente = await Paciente.findOne({ where: { cedula } });

    if (!paciente) {
      return res.status(404).json({ mensaje: "Paciente no encontrado" });
    }

    // Enviar los datos del paciente (sin el id)
    res.status(200).json({
      id_paciente: paciente.id_paciente,
      nombre: paciente.nombre,
      apellido: paciente.apellido,
      genero: paciente.genero,
      fecha_nacimiento: paciente.fecha_nacimiento,
      telefono: paciente.telefono,
      correo: paciente.correo,
      direccion: paciente.direccion,
    });
  } catch (error) {
    console.error("Error al buscar paciente:", error);
    res.status(500).json({ mensaje: "Error en la búsqueda del paciente" });
  }
};
