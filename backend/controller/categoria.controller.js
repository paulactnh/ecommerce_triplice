const Categoria = require('../models/Categoria')

const cadastrar = async (req, res) => {
    const valores = req.body || {}
    const { nome, descricao } = valores
    if (typeof nome !== 'string' || !nome.trim() || typeof descricao !== 'string' || !descricao.trim()) {
        return res.status(400).json({ message: 'Informe nome e descrição.' })
    }

    try {
        const categoriaExistente = await Categoria.findOne({ where: { nome: nome.trim() } })
        if (categoriaExistente) {
            return res.status(409).json({ message: 'Categoria já cadastrada.' })
        }
        const categoria = await Categoria.create({
            nome: nome.trim(),
            descricao: descricao.trim()
        })
        return res.status(201).json(categoria)
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Registro já cadastrado.' })
        }
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        console.error('Erro ao cadastrar categoria!', err)
        return res.status(500).json({ message: 'Erro ao cadastrar categoria!' })
    }
}

const listar = async (req, res) => {
    try {
        const categorias = await Categoria.findAll({ order: [['nome', 'ASC']] })
        return res.status(200).json(categorias)
    } catch (err) {
        console.error('Erro ao listar categorias!', err)
        return res.status(500).json({ message: 'Erro ao listar categorias!' })
    }
}

module.exports = { cadastrar, listar }