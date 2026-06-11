const { DataTypes } = require('sequelize');
const sequelize = require('../../Config/database');

const Reserva = sequelize.define('Reserva', {

    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },

    // id_usuario: {
    //     type: DataTypes.UUID,
    //     allowNull: false
    // },

    // id_conector: {
    //     type: DataTypes.UUID,
    //     allowNull: false
    // },

    fecha_Reserva: {
        type: DataTypes.DATEONLY,
        allowNull: false,
        validate: {
            isAfter: new Date().toISOString().split('T')[0]
        }
    },

    hora_Inicio: {
        type: DataTypes.TIME,
        allowNull: false
    },

    hora_Fin: {
        type: DataTypes.TIME,
        allowNull: false
    },

     duracion: {
        type: DataTypes.INTEGER,
        allowNull: false,
        validate: {
            min: 1
        }
    },
    
    estado: {
        type: DataTypes.ENUM(
            'pendiente', 
            'activa', 
            'cancelada', 
            'finalizada'
        ),
        defaultValue: 'pendiente',
        allowNull: false
    },

    totalPagar: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false,
        defaultValue: 0.00,
        validate: {
            min: 0.00
        }
    }
    
}, {
    timestamps: true,
    tableName: 'reservas'
});

module.exports = Reserva;