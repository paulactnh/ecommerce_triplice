const Usuario = require('./Usuario')
const Produto = require('./Produto')
const Categoria = require('./Categoria')
const Estoque = require('./Estoque')
const Pedido = require('./Pedido')
const ItemPedido = require('./ItemPedido')
const Entrega = require('./Entrega')

Categoria.hasMany(Produto, {
    foreignKey: 'idCategoria',
    onDelete: 'RESTRICT'
})

Produto.belongsTo(Categoria, {
    foreignKey: 'idCategoria',
    as: 'Categoria'
})

Produto.hasOne(Estoque, {
    foreignKey: 'idProduto',
    onDelete: 'CASCADE'
})

Estoque.belongsTo(Produto, {
    foreignKey: 'idProduto'
})

Usuario.hasMany(Pedido, {
    foreignKey: 'idUsuario',
    onDelete: 'RESTRICT'
})

Pedido.belongsTo(Usuario, {
    foreignKey: 'idUsuario'
})

Pedido.hasMany(ItemPedido, {
    foreignKey: 'idPedido',
    onDelete: 'CASCADE'
})

ItemPedido.belongsTo(Pedido, {
    foreignKey: 'idPedido'
})

Produto.hasMany(ItemPedido, {
    foreignKey: 'idProduto',
    onDelete: 'RESTRICT'
})

ItemPedido.belongsTo(Produto, {
    foreignKey: 'idProduto'
})

Pedido.hasOne(Entrega, {
    foreignKey: 'idPedido',
    onDelete: 'CASCADE'
})

Entrega.belongsTo(Pedido, {
    foreignKey: 'idPedido'
})

module.exports = { Usuario, Produto, Categoria, Estoque, Pedido, ItemPedido, Entrega }