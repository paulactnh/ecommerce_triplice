const db = require('../db/conn')
const Produto = require('../models/Produto')
const Estoque = require('../models/Estoque')

const cadastrar = async (req, res) => {
    const valores = req.body || {}
    const { idProduto, quantidade } = valores
    if (!Number.isInteger(idProduto) || idProduto < 1 || !Number.isInteger(quantidade) || quantidade < 0) {
        return res.status(400).json({ message: 'Informe produto e quantidade inteira não negativa.' })
    }

    try {
        const produto = await Produto.findByPk(idProduto)
        if (!produto) {
            return res.status(404).json({ message: 'Produto não encontrado.' })
        }

        const estoqueExistente = await Estoque.findOne({ where: { idProduto } })
        if (estoqueExistente) {
            return res.status(409).json({ message: 'Estoque já cadastrado.' })
        }

        const estoque = await Estoque.create({
            idProduto: idProduto,
            quantidade: quantidade
        })
        return res.status(201).json(estoque)
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Registro já cadastrado.' })
        }
        if (err.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ message: 'Registro vinculado a outros dados.' })
        }
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        console.error('Erro ao cadastrar estoque!', err)
        return res.status(500).json({ message: 'Erro ao cadastrar estoque!' })
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body || {}
    const { movimento } = valores
    if (!Number.isInteger(movimento) || movimento === 0) {
        return res.status(400).json({ message: 'Informe uma movimentação inteira diferente de zero.' })
    }

    try {
        const estoqueAtualizado = await db.transaction(async transaction => {
            const estoque = await Estoque.findByPk(id, {
                transaction,
                lock: transaction.LOCK.UPDATE
            })
            if (!estoque) {
                const err = new Error('Estoque não encontrado.')
                err.status = 404
                throw err
            }

            const quantidade = estoque.quantidade + movimento
            if (quantidade < 0) {
                const err = new Error('Quantidade insuficiente para a saída.')
                err.status = 409
                throw err
            }

            await estoque.update({ quantidade }, { transaction })
            return estoque
        })
        return res.status(200).json(estoqueAtualizado)
    } catch (err) {
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        if (err.status === 400 || err.status === 404 || err.status === 409) {
            return res.status(err.status).json({ message: err.message })
        }
        console.error('Erro ao atualizar estoque!', err)
        return res.status(500).json({ message: 'Erro ao atualizar estoque!' })
    }
}

module.exports = { cadastrar, atualizar }