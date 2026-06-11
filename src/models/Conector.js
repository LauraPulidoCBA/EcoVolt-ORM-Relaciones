const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Conector = sequelize.define('Conector', {

    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    codigo_fisico: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true
    },

    esta_bueno: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },

    tipo: {
        type: DataTypes.STRING(50),
        allowNull: false
    },

    potenciaKw: {
        type: DataTypes.DECIMAL(5, 2),
        allowNull: false,
        validate: {
            min: 1.0
        }
    },
    
    estado: {
        type: DataTypes.ENUM('disponible', 'ocupado', 'mantenimiento'),
        defaultValue: 'disponible',
        allowNull: false
    }
}, {
    timestamps: true,
    tableName: 'conectores'
});

module.exports = Conector;