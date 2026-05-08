const express= require("express");

const app=express();

const sequelize=require("./config/db")

require("./index");

app.use(express.json());
const usuarioRoutes = require("./routes/usuarioRoutes");
app.use("/api/usuarios", usuarioRoutes);

sequelize.sync({alter:true}).then(()=>{
    console.log("Conexión exitosa a la base de datos");

    app.listen(3000,()=>{
        console.log("Servidor corriendo en el puerto 3000");
    });
})
.catch((error)=>{
    console.log(error);
});
















