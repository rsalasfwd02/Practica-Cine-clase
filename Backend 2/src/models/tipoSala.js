const { DataTypes, Model } = require("sequelize");
const sequelize = require("../config/db");

class TipoSala extends Model {}

TipoSala.init({
    id_tipo_sala: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false
    },
    descripcion: {
        type: DataTypes.TEXT,
        allowNull: true
    }
}, {
    sequelize,
    modelName: "TipoSala",
    tableName: "tipo_sala",
    timestamps: true
});

module.exports = TipoSala;
