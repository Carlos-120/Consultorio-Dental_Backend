const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Doctor = sequelize.define(
  "doctor",
  {
    id_doctor: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    nombre: { type: DataTypes.STRING(50), allowNull: false },
    apellido: { type: DataTypes.STRING(50), allowNull: false },
    genero: {
      type: DataTypes.ENUM("masculino", "femenino", "otro"),
      allowNull: true,
    },
    cedula: { type: DataTypes.STRING(15), allowNull: false, unique: true },
    especialidad: { type: DataTypes.STRING(100), allowNull: false },
    telefono: { type: DataTypes.STRING(15), allowNull: true },
    correo: { type: DataTypes.STRING(100), allowNull: true },
    id_usuario: { type: DataTypes.INTEGER, allowNull: true }, // FK -> usuario.id_usuario
  },
  { tableName: "doctor", timestamps: false }
);

module.exports = Doctor;
