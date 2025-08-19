const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const HistorialClinico = sequelize.define(
  "historial_clinico",
  {
    id_historial: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_paciente: { type: DataTypes.INTEGER, allowNull: false }, // FK -> paciente.id_paciente
    fecha_registro: { type: DataTypes.DATEONLY, allowNull: false },
    diagnostico: { type: DataTypes.TEXT, allowNull: false },
    notas: { type: DataTypes.TEXT, allowNull: true },
  },
  { tableName: "historial_clinico", timestamps: false }
);

module.exports = HistorialClinico;
