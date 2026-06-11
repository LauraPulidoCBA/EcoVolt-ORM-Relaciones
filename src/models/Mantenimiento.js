const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Mantenimiento = sequelize.define('Mantenimiento', {

    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    fecha_revision: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        defaultValue: DataTypes.NOW
    },

    observaciones: {
        type: DataTypes.TEXT,
        allowNull: true
    }
    
}, {
    timestamps: true,
    tableName: 'mantenimientos'
});

module.exports = Mantenimiento;
