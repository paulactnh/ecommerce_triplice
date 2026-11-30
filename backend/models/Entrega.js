const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Entrega = db.define('Entrega', {
    codEntrega: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    idPedido: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        unique: true,
        references: {
            model: 'Pedido',
            key: 'codPedido'
        }
    },
    status: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    }
}, {
    timestamps: false,
    tableName: 'Entrega'
})

module.exports = Entrega