const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Sala extends Model {}

Sala.init({
    id_sala: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    capacidad: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
}, {
    sequelize,
    modelName: "Sala",
    tableName: "sala",
    timestamps: true
});

module.exports = Sala;
