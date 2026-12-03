const db = require('../db/conn')
const Produto = require('../models/Produto')
const Estoque = require('../models/Estoque')
const Categoria = require('../models/Categoria')
const catalogo = require('../data/catalogo')

const listar = (req, res) => {
    return res.status(200).json(catalogo)
}

const importarTodos = async (req, res) => {
    try {
        const resultado = await db.transaction(async transaction => {
            const categoriasBanco = await Categoria.findAll({ transaction })
            const categoriaPorNome = new Map(categoriasBanco.map(categoria => [
                categoria.nome.trim().toLocaleLowerCase('pt-BR'),
                categoria
            ]))
            const categoriasCriadas = []

            for (const nome of new Set(catalogo.map(item => item.categoria))) {
                const chave = nome.trim().toLocaleLowerCase('pt-BR')
                if (!categoriaPorNome.has(chave)) {
                    const categoria = await Categoria.create({
                        nome,
                        descricao: 'Produtos da categoria ' + nome + ' da loja Tríplice da Meia-Noite.'
                    }, { transaction })
                    categoriaPorNome.set(chave, categoria)
                    categoriasCriadas.push(categoria)
                }
            }

            const itens = catalogo.map(item => ({
                item,
                categoria: categoriaPorNome.get(item.categoria.trim().toLocaleLowerCase('pt-BR'))
            }))

            const nomes = itens.map(({ item }) => item.nome)
            const existentes = await Produto.findAll({
                where: { nome: nomes },
                attributes: ['nome'],
                transaction
            })
            if (existentes.length) {
                const erro = new Error('Já existem produtos com estes nomes: ' +
                    existentes.map(produto => produto.nome).join(', ') + '.')
                erro.status = 409
                throw erro
            }

            const importados = []
            for (const { item, categoria } of itens) {
                const produto = await Produto.create({
                    nome: item.nome,
                    descricao: item.descricao,
                    preco: item.preco,
                    imagem: item.imagem,
                    modoDeUso: item.modoDeUso,
                    idCategoria: categoria.codCategoria
                }, { transaction })

                const estoque = await Estoque.create({
                    idProduto: produto.codProduto,
                    quantidade: item.quantidadeInicial
                }, { transaction })

                importados.push({
                    ...produto.toJSON(),
                    estoqueProduto: estoque.toJSON(),
                    categoriaProduto: categoria.toJSON()
                })
            }

            return { produtos: importados, categoriasCriadas }
        })

        return res.status(201).json(resultado)
    } catch (erro) {
        if (erro.status) return res.status(erro.status).json({ message: erro.message })
        if (erro.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados do produto são inválidos.' })
        }
        if (erro.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'Uma categoria, produto ou estoque já foi cadastrado.' })
        }
        console.error('Erro ao importar catálogo de produtos!', erro)
        return res.status(500).json({ message: 'Erro ao importar catálogo de produtos.' })
    }
}

module.exports = { listar, importarTodos }
