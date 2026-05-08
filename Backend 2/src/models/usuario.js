const {DataTypes,Model}=require("sequelize");

const sequelize = require("../config/db");
class Usuario extends Model{}
  
Usuario.init({
    id_usuario:{
        type:DataTypes.INTEGER,
        autoIncrement:true,
        primaryKey:true
    },
    nombre:{
        type:DataTypes.STRING,
        allowNull:false
    },
    email:{
        type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    },
    password:{
        type:DataTypes.STRING(100),
        allowNull:false,
        unique:true
    }
}, {
    sequelize,
    modelName:"Usuario",
    tableName:"usuario",
    timestamps:true,       
});

module.exports=Usuario;