require('dotenv').config();
const { Sequelize } = require('sequelize')

const db = new Sequelize(process.env.DB_NAME || 'db_triplice', process.env.DB_USER || 'root', process.env.DB_PASSWORD || 'senai', {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: Number(process.env.DB_PORT || 3306),
    logging: false
})


module.exports = db
