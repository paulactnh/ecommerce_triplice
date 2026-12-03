const Produto = require('../models/Produto')
const Categoria = require('../models/Categoria')
const Estoque = require('../models/Estoque')
const { Op } = require('sequelize')

const campos = ['nome', 'descricao', 'preco', 'imagem', 'modoDeUso', 'idCategoria']
const include = [
    { model: Categoria, as: 'categoriaProduto' },
    { model: Estoque, as: 'estoqueProduto' }
]

const cadastrar = async (req, res) => {
    const valores = req.body || {}
    const { dados, mensagem } = validarDados(valores)
    if (mensagem) {
        return res.status(400).json({ message: mensagem })
    }

    try {
        const categoria = await Categoria.findByPk(dados.idCategoria)
        if (!categoria) {
            return res.status(404).json({ message: 'Categoria não encontrada.' })
        }

        const produto = await Produto.create({
            nome: dados.nome,
            descricao: dados.descricao,
            preco: dados.preco,
            imagem: dados.imagem,
            modoDeUso: dados.modoDeUso,
            idCategoria: dados.idCategoria
        })
        return res.status(201).json(produto)
    } catch (err) {
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        if (err.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ message: 'Registro vinculado a outros dados.' })
        }
        console.error('Erro ao cadastrar produto!', err)
        return res.status(500).json({ message: 'Erro ao cadastrar produto!' })
    }
}

const listar = async (req, res) => {
    try {
        const where = {}
        if (typeof req.query.nome === 'string' && req.query.nome.trim()) {
            const nome = req.query.nome.trim().replace(/[\\%_]/g, caractere => '\\' + caractere)
            where.nome = { [Op.like]: '%' + nome + '%' }
        }
        if (req.query.categoria !== undefined) {
            if (!/^\d+$/.test(req.query.categoria)) return res.status(400).json({ message: 'Categoria inválida.' })
            where.idCategoria = Number(req.query.categoria)
        }
        const produtos = await Produto.findAll({ where, include, order: [['nome', 'ASC']] })
        return res.status(200).json(produtos)
    } catch (err) {
        console.error('Erro ao listar produtos!', err)
        return res.status(500).json({ message: 'Erro ao listar produtos!' })
    }
}

const consultar = async (req, res) => {
    const id = req.params.id

    try {
        const produto = await Produto.findByPk(id, { include })
        if (!produto) {
            return res.status(404).json({ message: 'Produto não encontrado.' })
        }
        return res.status(200).json(produto)
    } catch (err) {
        console.error('Erro ao consultar produto!', err)
        return res.status(500).json({ message: 'Erro ao consultar produto!' })
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body || {}

    try {
        const produto = await Produto.findByPk(id)
        if (!produto) {
            return res.status(404).json({ message: 'Produto não encontrado.' })
        }

        const { dados, mensagem } = validarDados(valores, req.method === 'PATCH')
        if (mensagem) {
            return res.status(400).json({ message: mensagem })
        }

        if (dados.idCategoria) {
            const categoria = await Categoria.findByPk(dados.idCategoria)
            if (!categoria) {
                return res.status(404).json({ message: 'Categoria não encontrada.' })
            }
        }

        await produto.update(dados)
        return res.status(200).json(produto)
    } catch (err) {
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        if (err.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ message: 'Registro vinculado a outros dados.' })
        }
        console.error('Erro ao atualizar produto!', err)
        return res.status(500).json({ message: 'Erro ao atualizar produto!' })
    }
}

const apagar = async (req, res) => {
    const id = req.params.id

    try {
        const produto = await Produto.findByPk(id)
        if (!produto) {
            return res.status(404).json({ message: 'Produto não encontrado.' })
        }
        await produto.destroy()
        return res.status(204).end()
    } catch (err) {
        if (err.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ message: 'Registro vinculado a outros dados.' })
        }
        console.error('Erro ao apagar produto!', err)
        return res.status(500).json({ message: 'Erro ao apagar produto!' })
    }
}

function validarDados(valores, parcial = false) {
    const dados = {}
    for (const campo of campos) {
        if (parcial && !Object.hasOwn(valores, campo)) continue
        const valor = valores[campo]
        if (
            campo === 'preco' ? !/^\d{1,10}(\.\d{1,2})?$/.test(String(valor)) || Number(valor) <= 0 :
            campo === 'idCategoria' ? !Number.isSafeInteger(Number(valor)) || Number(valor) < 1 :
            typeof valor !== 'string' || !valor.trim()
        ) {
            return { mensagem: 'Valor inválido para ' + campo + '.' }
        }
        dados[campo] = typeof valor === 'string' ? valor.trim() : valor
    }

    if (dados.imagem && !/^https?:\/\/[^\s]+$/i.test(dados.imagem)) {
        return { mensagem: 'Informe uma URL HTTP ou HTTPS para a imagem.' }
    }

    return { dados }
}

module.exports = { cadastrar, listar, consultar, atualizar, apagar }
