const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class Cine extends Model {}

Cine.init({
    id_cine: { 
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    direccion: {
        type: DataTypes.STRING,
        allowNull: false
    },
    ciudad: {
        type: DataTypes.STRING,
        allowNull: false
    },
    pais: {
        type: DataTypes.STRING,
        allowNull: false
    },
    telefono: {
        type: DataTypes.STRING,
        allowNull: true
    }
}, {
    sequelize,
    modelName: "Cine",
    tableName: "cine",
    timestamps: true
});

module.exports = Cine;
