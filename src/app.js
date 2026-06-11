require('dotenv').config();

const express = require('express');
const sequelize = require('../Config/database');

// Modelos
const Usuario = require('./models/Usuario');
const Estacion = require('./models/Estacion');
const Conector = require('./models/Conector');
const Reserva = require('./models/Reserva');

const Tecnico = require('./models/Tecnico');

const Mantenimiento = require('./models/Mantenimiento');

const { start } = require('node:repl');

// Relaciones

// Relación Estación ↔ Conector (1:N)
Estacion.hasMany(Conector, {
    foreignKey: {name: 'estacionId', allowNull: false},
    onDelete: 'CASCADE', // Si la estación se destruye, los conectores se van con ella
    onUpdate: 'CASCADE'
});

Conector.belongsTo(Estacion, {
    foreignKey: 'estacionId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

// N:M      // Relación M:N Usuario ↔ Conector vía Reserva
Usuario.belongsToMany(Conector, {
    through: Reserva,
    foreignKey: 'usuarioId',
    otherKey: 'conectorId',
    onDelete: 'RESTRICT' // No puedo borrar el usuario si tiene un historial
});

Conector.belongsToMany(Usuario, {
    through: Reserva,
    foreignKey: 'conectorId',
    otherKey: 'usuarioId',
    onDelete: 'RESTRICT'
});

// Relación Usuario ↔ Reserva (1:N)
Usuario.hasMany(Reserva, {
    foreignKey: 'usuarioId',
    onDelete: 'CASCADE', // Si el usuario se borra, sus reservas se borran también
    onUpdate: 'CASCADE'
});

Reserva.belongsTo(Usuario, {
    foreignKey: 'usuarioId',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});

// Relación Conector ↔ Reserva (1:N, RESTRICT)
Conector.hasMany(Reserva, {
    foreignKey: 'conectorId',
    onDelete: 'RESTRICT', // No puedo borrar el conector si tiene reservas activas
    onUpdate: 'CASCADE'
});

Reserva.belongsTo(Conector, {
    foreignKey: 'conectorId',
    onDelete: 'RESTRICT', 
    onUpdate: 'CASCADE'
});

// Relación Conector ↔ Técnico vía Mantenimiento (M:N)
Conector.belongsToMany(Tecnico, {
    through: Mantenimiento,
    foreignKey: 'conectorId',
    onDelete: 'CASCADE' // Si se borra conector, se borran mantenimientos
});

Tecnico.belongsToMany(Conector, {
    through: Mantenimiento,
    foreignKey: 'tecnicoId',
    onDelete: 'CASCADE' // Si se borra técnico, se borran mantenimientos
});

// Configuración del servidor
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

async function startServer() {
    try {
        console.log('Conectándose a la BD...');

        console.log('Verificando la estructura');

        await sequelize.sync({alter: true});

        console.log('Ecosistema creado correctamente');

        console.log('Modelos actualizados correctamente');

        app.listen(PORT, () => {
            console.log(`Backend corriendo en http://localhost:${PORT}`)
        });
        
    } catch (error){
        console.error('No se pudo inicializar el ecosistema:', error);
        console.error(`Fallo en: `, error);
        process.exit(1);
    }
}

startServer();