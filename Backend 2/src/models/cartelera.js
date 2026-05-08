const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Cartelera extends Model {}

Cartelera.init({
    id_cartelera: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    fecha_inicio: {
        type: DataTypes.DATEONLY,
        allowNull: false
    },
    fecha_fin: {
        type: DataTypes.DATEONLY,
        allowNull: false
    }
}, {
    sequelize,
    modelName: "Cartelera",
    tableName: "cartelera",
    timestamps: true
});

module.exports = Cartelera;
