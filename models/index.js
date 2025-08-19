const Usuario = require("./usuario");
const Doctor = require("./doctor");
const Paciente = require("./paciente");
const HistorialClinico = require("./historial_clinico");
const Tratamiento = require("./tratamiento");
const Cita = require("./cita");
const DetalleTratamiento = require("./detalle_tratamiento");

// Doctor — Usuario
Doctor.belongsTo(Usuario, {
  as: "usuario",
  foreignKey: "id_usuario",
  onDelete: "SET NULL",
});
Usuario.hasOne(Doctor, {
  as: "doctorPerfil",
  foreignKey: "id_usuario",
  onDelete: "SET NULL",
});

// Paciente — HistorialClinico
Paciente.hasMany(HistorialClinico, {
  as: "historiales",
  foreignKey: "id_paciente",
  onDelete: "CASCADE",
});
HistorialClinico.belongsTo(Paciente, {
  as: "paciente",
  foreignKey: "id_paciente",
  onDelete: "CASCADE",
});

// Paciente — Cita
Paciente.hasMany(Cita, {
  as: "citas",
  foreignKey: "id_paciente",
  onDelete: "CASCADE",
});
Cita.belongsTo(Paciente, {
  as: "paciente",
  foreignKey: "id_paciente",
  onDelete: "CASCADE",
});

// Doctor — Cita
Doctor.hasMany(Cita, {
  as: "citas",
  foreignKey: "id_doctor",
  onDelete: "CASCADE",
});
Cita.belongsTo(Doctor, {
  as: "doctor",
  foreignKey: "id_doctor",
  onDelete: "CASCADE",
});

// Cita — DetalleTratamiento — Tratamiento  (Cita N—N Tratamiento vía DetalleTratamiento)
Cita.hasMany(DetalleTratamiento, {
  as: "detalles",
  foreignKey: "id_cita",
  onDelete: "CASCADE",
});
DetalleTratamiento.belongsTo(Cita, {
  as: "cita",
  foreignKey: "id_cita",
  onDelete: "CASCADE",
});

Tratamiento.hasMany(DetalleTratamiento, {
  as: "detalles",
  foreignKey: "id_tratamiento",
  onDelete: "CASCADE",
});
DetalleTratamiento.belongsTo(Tratamiento, {
  as: "tratamiento",
  foreignKey: "id_tratamiento",
  onDelete: "CASCADE",
});

module.exports = {
  Usuario,
  Doctor,
  Paciente,
  HistorialClinico,
  Tratamiento,
  Cita,
  DetalleTratamiento,
};
