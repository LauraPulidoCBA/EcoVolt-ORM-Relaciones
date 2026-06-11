const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Tecnico = sequelize.define('Tecnico', {

    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    especialidad: {
        type: DataTypes.STRING(100),
        allowNull: false
    },

    telefono: {
        type: DataTypes.STRING(20),
        allowNull: true
    }
    
}, {
    timestamps: true,
    tableName: 'tecnicos'
});

module.exports = Tecnico;
