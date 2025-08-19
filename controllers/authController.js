const Usuario = require("../models/usuario");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Función para registrar un usuario
exports.registrar = async (req, res) => {
  const { correo, password, rol } = req.body;

  try {
    const existe = await Usuario.findOne({ where: { correo } });
    if (existe)
      return res.status(400).json({ mensaje: "Correo ya registrado." });

    const hash = await bcrypt.hash(password, 10);
    const nuevoUsuario = await Usuario.create({
      correo,
      password: hash,
      rol,
    });

    res.status(201).json({
      mensaje: "Usuario registrado.",
      usuario: nuevoUsuario,
    });
  } catch (error) {
    res.status(500).json({ error: "Error en el registro." });
  }
};

// Función de login
exports.login = async (req, res) => {
  const { correo, password } = req.body;

  try {
    const usuario = await Usuario.findOne({ where: { correo } });
    if (!usuario)
      return res.status(400).json({ mensaje: "Correo no registrado." });

    const match = await bcrypt.compare(password, usuario.password);
    if (!match)
      return res.status(401).json({ mensaje: "Contraseña incorrecta." });

    const token = jwt.sign(
      { id: usuario.id_usuario, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.status(200).json({
      token,
      usuario: {
        id: usuario.id_usuario,
        rol: usuario.rol,
        correo: usuario.correo,
      },
    });
  } catch (error) {
    res.status(500).json({ error: "Error en el login." });
  }
};
