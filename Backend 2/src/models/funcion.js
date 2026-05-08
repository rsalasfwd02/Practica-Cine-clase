const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Funcion extends Model {}

Funcion.init({
    id_funcion: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    fecha: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    hora_inicio: {
        type: DataTypes.TIME,
        allowNull: false
    },
    hora_fin: {
        type: DataTypes.TIME,
        allowNull: false
    },
    precio: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    sequelize,
    modelName: "Funcion",
    tableName: "funcion",
    timestamps: true
});

module.exports = Funcion;
