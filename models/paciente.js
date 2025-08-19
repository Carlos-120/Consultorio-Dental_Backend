const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Paciente = sequelize.define(
  "paciente",
  {
    id_paciente: {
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
    fecha_nacimiento: { type: DataTypes.DATEONLY, allowNull: true },
    telefono: { type: DataTypes.STRING(15), allowNull: true },
    correo: { type: DataTypes.STRING(100), allowNull: true },
    direccion: { type: DataTypes.STRING(150), allowNull: true },
  },
  {
    tableName: "paciente",
    timestamps: false,
    indexes: [{ name: "idx_paciente_nombre", fields: ["nombre", "apellido"] }],
  }
);

module.exports = Paciente;
