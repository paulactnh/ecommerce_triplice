const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Produto = db.define('Produto', {
    codProduto: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    descricao: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    preco: {
        type: DataTypes.DECIMAL(12, 2),
        allowNull: false,
        validate: { min: 0 }
    },
    imagem: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    modoDeUso: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    idCategoria: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'categorias',
            key: 'codCategoria'
        }
    }
}, {
    timestamps: false,
    tableName: 'Produto'
})

module.exports = Produto