const {Usuario} = require("../index");

const crearUsuario=async(req,res)=>{
    try {
        const {nombre,email,password}=req.body;
        const nuevoUsuario=await Usuario.create({nombre,email,password});
        res.status(200).json(nuevoUsuario);
    } catch (error) {
        res.status(500).json({mensaje:error.message});
    }
}

const obtenerUsuarios=async(req,res)=>{
    try {
        const usuarios=await Usuario.findAll();
        res.status(200).json(usuarios);
    } catch (error) {
        res.status(500).json({mensaje:error.message});
    }
}

const eliminarUsuario=async(req,res)=>{
    try {
        const {id_usuario}=req.params;
        const usuario=await Usuario.findByPk(id_usuario);
        if(!usuario){
            return res.status(404).json({mensaje:"Usuario no encontrado"});
        }
        await usuario.destroy();
        res.status(200).json({mensaje:"Usuario eliminado exitosamente"});
    } catch (error) {
        res.status(500).json({mensaje:error.message});
    }
}


const editarUsuario=async(req,res)=>{
    try {
        const {id_usuario}=req.params;
        const {nombre,email,password}=req.body;
        const usuario=await Usuario.findByPk(id_usuario);
        if(!usuario){
            return res.status(404).json({mensaje:"Usuario no encontrado"});
        }
        await usuario.update{(
     
        nombre,
        email,
        password,
        
        )}  
        res.status(200).json({UsuarioEncontrado:usuario});
    } catch (error) {
        res.status(500).json({mensaje:error.message});
    }
}


module.exports = {crearUsuario,
    obtenerUsuarios,
    eliminarUsuario,
    editarUsuario
};



