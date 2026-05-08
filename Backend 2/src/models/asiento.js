const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Asiento extends Model {}

Asiento.init({
    id_asiento: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    fila: {
        type: DataTypes.STRING(2),
        allowNull: false
    },
    numero: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    tipo: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    sequelize,
    modelName: "Asiento",
    tableName: "asiento",
    timestamps: true
});

module.exports = Asiento;
