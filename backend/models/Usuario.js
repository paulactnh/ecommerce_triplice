const { DataTypes } = require('sequelize')
const db = require('../db/conn')

const Usuario = db.define('Usuario', {
    codUsuario: {
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { notEmpty: true }
    },
    senha: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    cpf: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: { notEmpty: true }
    },
    cep: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    rua: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    bairro: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    cidade: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: { notEmpty: true }
    },
    admin: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
    }
}, {
    timestamps: false,
    tableName: 'Usuario'
})

module.exports = Usuario