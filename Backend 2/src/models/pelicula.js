const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Pelicula extends Model {}

Pelicula.init({
    id_pelicula: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    duracion: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    genero: {
        type: DataTypes.STRING,
        allowNull: false
    },
    clasificacion_edad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    fecha_estreno: {
        type: DataTypes.DATEONLY,
        allowNull: true
    }
}, {
    sequelize,
    modelName: "Pelicula",
    tableName: "pelicula",
    timestamps: true
});

module.exports = Pelicula;
