// /backend/controllers/doctorController.js
const Doctor = require("../models/doctor");

const { Op } = require("sequelize");
exports.list = async (req, res) => {
  try {
    const { q = "", especialidad = "", page = 1, size = 12 } = req.query;
    const where = {};
    if (q) {
      where[Op.or] = [
        { nombre: { [Op.like]: `%${q}%` } },
        { apellido: { [Op.like]: `%${q}%` } },
        { cedula: { [Op.like]: `%${q}%` } },
      ];
    }
    if (especialidad) where.especialidad = { [Op.like]: `%${especialidad}%` };

    const limit = Math.min(parseInt(size, 10) || 12, 50);
    const offset = (Math.max(parseInt(page, 10), 1) - 1) * limit;

    const { rows, count } = await Doctor.findAndCountAll({
      where,
      limit,
      offset,
      order: [
        ["apellido", "ASC"],
        ["nombre", "ASC"],
      ],
      attributes: [
        "id_doctor",
        "nombre",
        "apellido",
        "genero",
        "cedula",
        "especialidad",
        "telefono",
        "correo",
      ],
    });

    res.json({
      data: rows,
      page: Number(page),
      pages: Math.ceil(count / limit),
      total: count,
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ mensaje: "Error al listar doctores" });
  }
};
exports.registrarDoctor = async (req, res) => {
  const { nombre, apellido, genero, cedula, especialidad, telefono, correo } =
    req.body;

  try {
    const doctorExistente = await Doctor.findOne({ where: { cedula } });
    if (doctorExistente) {
      return res.status(400).json({ mensaje: "La cédula ya está registrada." });
    }

    // Crear el nuevo doctor
    const nuevoDoctor = await Doctor.create({
      nombre,
      apellido,
      genero,
      cedula,
      especialidad,
      telefono,
      correo,
    });

    res.status(201).json({
      mensaje: "Doctor registrado con éxito",
      doctor: nuevoDoctor,
    });
  } catch (error) {
    console.error("Error al registrar doctor:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
};

exports.obtenerDoctores = async (req, res) => {
  try {
    const doctores = await Doctor.findAll(); // Obtener todos los doctores
    res.status(200).json(doctores);
  } catch (error) {
    console.error("Error al obtener doctores:", error);
    res.status(500).json({ mensaje: "Error al obtener la lista de doctores" });
  }
};
