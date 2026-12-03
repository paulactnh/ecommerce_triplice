const db = require('../db/conn')
const Produto = require('../models/Produto')
const Estoque = require('../models/Estoque')
const Pedido = require('../models/Pedido')
const ItemPedido = require('../models/ItemPedido')
const Entrega = require('../models/Entrega')
const Usuario = require('../models/Usuario')

const incluir = [
    { model: Entrega, as: 'entregaPedido' },
    {
        model: ItemPedido,
        as: 'itemPedidoPedido',
        include: [{
            model: Produto,
            as: 'produtoItemPedido',
            attributes: ['nome']
        }]
    }
]
const calcularFrete = cep => {
    const cepNumerico = String(cep).replace(/\D/g, '')
    if (!/^\d{8}$/.test(cepNumerico)) return null
    const prefixo = Number(cepNumerico.charAt(0))
    if ([0, 1].includes(prefixo)) return 1590
    if ([2, 3, 8].includes(prefixo)) return 1990
    if ([4, 5, 9].includes(prefixo)) return 2490
    return 2990
}

const cadastrar = async (req, res) => {
    const valores = req.body || {}
    const { itens, pagamento } = valores
    if (!Array.isArray(itens) || !itens.length || pagamento !== 'SIMULADO') {
        return res.status(400).json({ message: 'Informe os itens e confirme o pagamento simulado.' })
    }

    const quantidades = new Map()
    for (const item of itens) {
        if (!item || !Number.isInteger(item.idProduto) || item.idProduto < 1 || !Number.isInteger(item.quantidade) || item.quantidade < 1) {
            return res.status(400).json({ message: 'Produto ou quantidade inválida.' })
        }
        const quantidade = (quantidades.get(item.idProduto) || 0) + item.quantidade
        if (quantidade > 4294967295) return res.status(400).json({ message: 'Quantidade inválida.' })
        quantidades.set(item.idProduto, quantidade)
    }

    try {
        const usuario = await Usuario.findByPk(req.usuario.codUsuario, { attributes: ['cep'] })
        const freteEmCentavos = usuario && calcularFrete(usuario.cep)
        if (!usuario) return res.status(404).json({ message: 'Usuário não encontrado.' })
        if (freteEmCentavos === null) return res.status(400).json({ message: 'CEP inválido.' })

        const novoPedido = await db.transaction(async transaction => {
            let total = freteEmCentavos
            const linhas = []
            const ids = [...quantidades.keys()].sort((a, b) => a - b)
            for (const idProduto of ids) {
                const produto = await Produto.findByPk(idProduto, { transaction, lock: transaction.LOCK.UPDATE })
                const estoque = await Estoque.findOne({ where: { idProduto }, transaction, lock: transaction.LOCK.UPDATE })
                const quantidade = quantidades.get(idProduto)
                if (!produto || !estoque || estoque.quantidade < quantidade) {
                    const erro = new Error('Estoque insuficiente para ' + (produto?.nome || 'o produto ' + idProduto) + '.')
                    erro.status = 409
                    throw erro
                }

                total += Math.round(Number(produto.preco) * 100) * quantidade
                if (total > 999999999999) {
                    const erro = new Error('O total excede o limite permitido.')
                    erro.status = 400
                    throw erro
                }
                linhas.push({ idProduto, quantidade, precoUnit: produto.preco })
                await estoque.update({ quantidade: estoque.quantidade - quantidade }, { transaction })
            }

            const novo = await Pedido.create({
                idUsuario: req.usuario.codUsuario,
                valorTotal: (total / 100).toFixed(2),
                status: 'CONFIRMADO'
            }, { transaction })
            await ItemPedido.bulkCreate(linhas.map(item => ({ ...item, idPedido: novo.codPedido })), { transaction })
            await Entrega.create({ idPedido: novo.codPedido, status: 'AGUARDANDO_ENVIO' }, { transaction })
            return novo
        })
        return res.status(201).json(novoPedido)
    } catch (err) {
        if (err.name === 'SequelizeForeignKeyConstraintError') {
            return res.status(409).json({ message: 'Registro vinculado a outros dados.' })
        }
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        if (err.status === 400 || err.status === 404 || err.status === 409) {
            return res.status(err.status).json({ message: err.message })
        }
        console.error('Erro ao cadastrar pedido!', err)
        return res.status(500).json({ message: 'Erro ao cadastrar pedido!' })
    }
}

const frete = async (req, res) => {
    try {
        const usuario = await Usuario.findByPk(req.usuario.codUsuario, { attributes: ['cep'] })
        if (!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado.' })
        }
        const cep = usuario.cep
        const valor = calcularFrete(cep)
        if (valor === null) return res.status(400).json({ message: 'CEP inválido.' })
        return res.status(200).json({ cep, valor: valor / 100, estimativa: true })
    } catch (err) {
        console.error('Erro ao consultar frete!', err)
        return res.status(500).json({ message: 'Erro ao consultar frete!' })
    }
}

const listar = async (req, res) => {
    try {
        const where = req.path === '/pedidos/meus-pedidos' ? { idUsuario: req.usuario.codUsuario } : {}
        const pedidos = await Pedido.findAll({
            where: where,
            order: [['data', 'DESC']],
            include: incluir
        })
        return res.status(200).json(pedidos)
    } catch (err) {
        console.error('Erro ao listar pedidos!', err)
        return res.status(500).json({ message: 'Erro ao listar pedidos!' })
    }
}

module.exports = { cadastrar, listar, frete }
