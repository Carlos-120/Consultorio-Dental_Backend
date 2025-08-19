const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const DetalleTratamiento = sequelize.define(
  "detalle_tratamiento",
  {
    id_detalle: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    id_cita: { type: DataTypes.INTEGER, allowNull: false }, // FK -> cita.id_cita
    id_tratamiento: { type: DataTypes.INTEGER, allowNull: false }, // FK -> tratamiento.id_tratamiento
    observaciones: { type: DataTypes.TEXT, allowNull: true },
    precio_final: { type: DataTypes.DECIMAL(10, 2), allowNull: true },
  },
  { tableName: "detalle_tratamiento", timestamps: false }
);

module.exports = DetalleTratamiento;
