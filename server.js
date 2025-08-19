// /backend/server.js
require("dotenv").config(); // Cargar variables de entorno
const express = require("express");
const cors = require("cors");
const sequelize = require("./config/db"); // Configuración de base de datos
const usuarioRoutes = require("./routes/usuarioRoutes");
const doctorRoutes = require("./routes/doctorRoutes");
const pacienteRoutes = require("./routes/pacienteRoutes");
const citaRoutes = require("./routes/citaRoutes");
const authRoutes = require("./routes/authRoutes");
const tratamientoRoutes = require("./routes/tratamientoRoutes");
const detalleTratamientoRoutes = require("./routes/detalleTratamientoRoutes");
const historialRoutes = require("./routes/historialRutes");
require("./models");
const app = express();

// Middleware para manejar solicitudes CORS
app.use(
  cors({
    origin: "http://localhost:5173", // Permite solo tu frontend (puedes poner '*' para desarrollo)
    credentials: true, // Si vas a usar cookies/autenticación
  })
);

// Middleware para leer JSON
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/doctors", doctorRoutes);
app.use("/api/doctores", doctorRoutes);
app.use("/api/pacientes", pacienteRoutes);
app.use("/api/citas", citaRoutes);
app.use("/api/tratamientos", tratamientoRoutes);
app.use("/api/tratamientos/detalle", detalleTratamientoRoutes);
app.use("/api/historial", historialRoutes);

// Ruta simple para comprobar si el backend responde
app.get("/", (req, res) => {
  res.send("¡Backend del consultorio dental funcionando! 😁");
});

// Conexión a la base de datos y arranque del servidor
sequelize
  .authenticate()
  .then(() => {
    console.log("✅ Conexión a MySQL exitosa.");
    // Sincronizar modelos (opcional: {force: true} si quieres borrar/crear tablas)
    return sequelize.sync();
  })
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => {
      console.log(`🚀 Servidor backend corriendo en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("❌ Error de conexión a la base de datos:", err);
  });
