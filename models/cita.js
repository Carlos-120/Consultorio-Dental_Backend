const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Cita = sequelize.define(
  "cita",
  {
    id_cita: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    id_paciente: { type: DataTypes.INTEGER, allowNull: false }, // FK -> paciente.id_paciente
    id_doctor: { type: DataTypes.INTEGER, allowNull: false }, // FK -> doctor.id_doctor
    fecha: { type: DataTypes.DATEONLY, allowNull: false },
    hora: { type: DataTypes.TIME, allowNull: false },
    motivo: { type: DataTypes.TEXT, allowNull: true },
    estado: {
      type: DataTypes.ENUM("pendiente", "confirmada", "cancelada", "atendida"),
      defaultValue: "pendiente",
    },
    observaciones: { type: DataTypes.TEXT, allowNull: true },
  },
  {
    tableName: "cita",
    timestamps: false,
    indexes: [{ name: "idx_cita_fecha", fields: ["fecha"] }],
  }
);

module.exports = Cita;
