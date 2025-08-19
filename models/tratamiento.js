const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Tratamiento = sequelize.define(
  "tratamiento",
  {
    id_tratamiento: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: { type: DataTypes.STRING(100), allowNull: false },
    descripcion: { type: DataTypes.TEXT, allowNull: true },
    costo: { type: DataTypes.DECIMAL(10, 2), allowNull: false },
  },
  {
    tableName: "tratamiento",
    timestamps: false,
    indexes: [{ name: "idx_tratamiento_nombre", fields: ["nombre"] }],
  }
);

module.exports = Tratamiento;
