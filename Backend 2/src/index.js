const Usuario = require("./models/usuario");
const Cine = require("./models/cine");
const Pelicula = require("./models/pelicula");
const TipoSala = require("./models/tipoSala");
const Sala = require("./models/sala");
const Asiento = require("./models/asiento");
const Cartelera = require("./models/cartelera");
const Funcion = require("./models/funcion");
const Entrada = require("./models/entrada");

// Definir relaciones

// Cine - Sala (1 a N)
Cine.hasMany(Sala, { foreignKey: 'id_cine' });
Sala.belongsTo(Cine, { foreignKey: 'id_cine' });

// TipoSala - Sala (1 a N)
TipoSala.hasMany(Sala, { foreignKey: 'id_tipo_sala' });
Sala.belongsTo(TipoSala, { foreignKey: 'id_tipo_sala' });

// Sala - Asiento (1 a N)
Sala.hasMany(Asiento, { foreignKey: 'id_sala' });
Asiento.belongsTo(Sala, { foreignKey: 'id_sala' });

// Cine - Cartelera (1 a N)
Cine.hasMany(Cartelera, { foreignKey: 'id_cine' });
Cartelera.belongsTo(Cine, { foreignKey: 'id_cine' });

// Pelicula - Funcion (1 a N)
Pelicula.hasMany(Funcion, { foreignKey: 'id_pelicula' });
Funcion.belongsTo(Pelicula, { foreignKey: 'id_pelicula' });

// Sala - Funcion (1 a N)
Sala.hasMany(Funcion, { foreignKey: 'id_sala' });
Funcion.belongsTo(Sala, { foreignKey: 'id_sala' });

// Cartelera - Funcion (1 a N)
Cartelera.hasMany(Funcion, { foreignKey: 'id_cartelera' });
Funcion.belongsTo(Cartelera, { foreignKey: 'id_cartelera' });

// Funcion - Entrada (1 a N)
Funcion.hasMany(Entrada, { foreignKey: 'id_funcion' });
Entrada.belongsTo(Funcion, { foreignKey: 'id_funcion' });

// Asiento - Entrada (1 a N)
Asiento.hasMany(Entrada, { foreignKey: 'id_asiento' });
Entrada.belongsTo(Asiento, { foreignKey: 'id_asiento' });

// Usuario - Entrada (1 a N) -> opcional, lo mantenemos por si acaso
Usuario.hasMany(Entrada, { foreignKey: 'id_usuario' });
Entrada.belongsTo(Usuario, { foreignKey: 'id_usuario' });

module.exports = {
    Usuario,
    Cine,
    Pelicula,
    TipoSala,
    Sala,
    Asiento,
    Cartelera,
    Funcion,
    Entrada
};
