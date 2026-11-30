const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Estoque = db.define('Estoque', {
    codEstoque: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    idProduto: {
        type: DataTypes.INTEGER.UNSIGNED,
        allowNull: false,
        unique: true,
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
    }
}, {
    timestamps: false,
    tableName: 'Estoque'
})

module.exports = Estoque