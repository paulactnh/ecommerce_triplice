const express = require('express')
const app = express()
const cors = require('cors')
const conn = require('./db/conn')

const PORT = Number(process.env.PORT || 3000)
const hostname = 'localhost'

require('./models/rel')
const usuarioController = require('./controller/usuario.controller')
const produtoController = require('./controller/produto.controller')
const catalogoController = require('./controller/catalogo.controller')
const categoriaController = require('./controller/categoria.controller')
const estoqueController = require('./controller/estoque.controller')
const pedidoController = require('./controller/pedido.controller')
const entregaController = require('./controller/entrega.controller')
const relatorioController = require('./controller/relatorio.controller')
const authController = require('./controller/auth.controller')
const authMiddleware = require('./middleware/auth.middleware.js')

//-------------- Middleware -------------
app.use(express.urlencoded({ extended: true }))
app.use(express.json())
app.use(cors())

//----------- Rotas públicas -------------
app.post('/login', authController.login)
app.post('/usuarios', usuarioController.cadastrar)
app.get('/produtos', produtoController.listar)
app.get('/produtos/buscar', produtoController.listar)
app.get('/produtos/:id', produtoController.consultar)
app.get('/categorias', categoriaController.listar)
app.get('/', (req, res) => {
    res.status(200).json({ message: 'API Tríplice da Meia-Noite rodando!' })
})

//----------- Rotas privadas -------------
app.use(authMiddleware)
app.get('/usuarios/perfil', usuarioController.consultar)
app.put('/usuarios/:id', usuarioController.atualizar)
app.patch('/usuarios/:id', usuarioController.atualizar)
app.get('/pedidos/frete', pedidoController.frete)
app.post('/pedidos', pedidoController.cadastrar)
app.get('/pedidos/meus-pedidos', pedidoController.listar)

//----------- Rotas administrativas -------------
app.use((req, res, next) => {
    if (!req.usuario.admin) {
        return res.status(403).json({ message: 'Acesso administrativo restrito.' })
    }
    next()
})
app.patch('/administracao/usuarios/promover', usuarioController.promover)
app.get('/administracao/catalogo-produtos', catalogoController.listar)
app.post('/administracao/catalogo-produtos/importar-todos', catalogoController.importarTodos)
app.post('/categorias', categoriaController.cadastrar)
app.post('/produtos', produtoController.cadastrar)
app.put('/produtos/:id', produtoController.atualizar)
app.patch('/produtos/:id', produtoController.atualizar)
app.delete('/produtos/:id', produtoController.apagar)
app.post('/estoque', estoqueController.cadastrar)
app.put('/estoque/:id', estoqueController.atualizar)
app.get('/pedidos', pedidoController.listar)
app.patch('/entregas/:id', entregaController.atualizar)
app.get('/relatorios/vendas', relatorioController.vendas)
app.get('/relatorios/estoque', relatorioController.estoque)

app.use((req, res) => res.status(404).json({ message: 'Rota não encontrada.' }))

app.use((erro, req, res, next) => {
    if (res.headersSent) return next(erro)
    if (erro.name === 'SequelizeUniqueConstraintError' || erro.name === 'SequelizeForeignKeyConstraintError') {
        return res.status(409).json({ message: 'Registro duplicado ou vinculado a outros dados.' })
    }
    if (erro.name === 'SequelizeValidationError' || erro.type === 'entity.parse.failed') {
        return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
    }
    if (erro.status && erro.status < 500) return res.status(erro.status).json({ message: erro.message })
    console.error(erro)
    res.status(500).json({ message: 'Erro ao processar a solicitação.' })
})

//----------- Servidor ---------------
if (require.main === module) {
    conn.sync()
        .then(() => {
            app.listen(PORT, hostname, () => {
                console.log(`Servidor rodando em http://${hostname}:${PORT}`)
            })
        })
        .catch(err => {
            console.error('Erro ao conectar com o banco de dados!', err)
            process.exitCode = 1
        })
}

module.exports = app
