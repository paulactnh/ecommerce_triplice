const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const ItemPedido = db.define('ItemPedido', {
    codItem: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    idPedido: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
            model: 'Pedido',
            key: 'codPedido'
        }
    },
    idProduto: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        references: {
            model: 'Produto',
            key: 'codProduto'
        }
    },
    quantidade: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        validate: {
            isInt: true,
            min: 0
        }
    },
    precoUnit: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: { min: 0 }
    }
}, {
    timestamps: false,
    tableName: 'ItemPedido'
})

module.exports = ItemPedido