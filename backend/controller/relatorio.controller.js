const { QueryTypes } = require('sequelize')
const db = require('../db/conn')
const Produto = require('../models/Produto')
const Estoque = require('../models/Estoque')

const vendas = async (req, res) => {
    try {
        const vendas = await db.query(
            "SELECT DATE_FORMAT(data, '%Y-%m') AS mes, SUM(valorTotal) AS total FROM Pedido GROUP BY mes ORDER BY mes",
            { type: QueryTypes.SELECT }
        )
        return res.status(200).json(vendas)
    } catch (err) {
        console.error('Erro ao consultar relatório de vendas!', err)
        return res.status(500).json({ message: 'Erro ao consultar relatório de vendas!' })
    }
}

const estoque = async (req, res) => {
    try {
        const produtos = await Produto.findAll({
            attributes: ['nome'],
            include: [{ model: Estoque, as: 'estoqueProduto' }],
            order: [['nome', 'ASC']]
        })
        const resultado = []
        produtos.forEach(produto => {
            resultado.push({
                nome: produto.nome,
                quantidade: produto.estoqueProduto?.quantidade || 0
            })
        })
        return res.status(200).json(resultado)
    } catch (err) {
        console.error('Erro ao consultar relatório de estoque!', err)
        return res.status(500).json({ message: 'Erro ao consultar relatório de estoque!' })
    }
}

module.exports = { vendas, estoque }
