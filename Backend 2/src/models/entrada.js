const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Entrada extends Model {}

Entrada.init({
    id_entrada: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    estado: {
        type: DataTypes.STRING,
        allowNull: false
    },
    precio_final: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    sequelize,
    modelName: "Entrada",
    tableName: "entrada",
    timestamps: true
});

module.exports = Entrada;
