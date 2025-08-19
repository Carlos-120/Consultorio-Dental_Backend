const Usuario = require("../models/usuario");
const bcrypt = require("bcrypt");

// REGISTRO
exports.registrarUsuario = async (req, res) => {
  const { correo, password, rol } = req.body;

  try {
    if (!correo || !password || !rol) {
      return res
        .status(400)
        .json({ mensaje: "Correo, contraseña y rol son obligatorios" });
    }

    const existe = await Usuario.findOne({ where: { correo } });
    if (existe) {
      return res.status(409).json({ mensaje: "El correo ya está registrado" });
    }

    const hash = await bcrypt.hash(password, 10);

    const nuevo = await Usuario.create({
      correo,
      password: hash,
      rol,
    });

    res.status(201).json({
      mensaje: "Usuario creado con éxito",
      usuario: nuevo,
    });
  } catch (error) {
    console.error("Error al registrar usuario:", error);
    res.status(500).json({ mensaje: "Error del servidor" });
  }
};
