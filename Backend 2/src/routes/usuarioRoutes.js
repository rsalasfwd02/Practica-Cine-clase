const express = require("express");
const router = express.Router();

const {crearUsuario,
    obtenerUsuarios,eliminarUsuario,
    editarUsuario
} =require("../controllers/UsuarioController");

router.post("/crearUsuario",crearUsuario);
router.get("/obtenerUsuarios",obtenerUsuarios);
router.delete("/eliminarUsuario/:id_usuario",eliminarUsuario);
router.put("/editarUsuario/:id_usuario",editarUsuario);











