const jwt = require("jsonwebtoken");

const verificarRol =
  (rolesPermitidos = []) =>
  (req, res, next) => {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return res.status(401).json({ mensaje: "Token no proporcionado" });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (!rolesPermitidos.includes(decoded.rol)) {
        return res.status(403).json({ mensaje: "Acceso denegado" });
      }
      req.usuario = decoded;
      next();
    } catch {
      return res.status(403).json({ mensaje: "Token inválido" });
    }
  };

module.exports = verificarRol;
