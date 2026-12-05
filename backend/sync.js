require('./models/rel')
const conn = require('./db/conn')

async function syncDataBase() {
    try {
        await conn.sync({force: true})
        console.log('Tabelas sincronizadas!!')
    } catch (err) {
        console.error('Erro ao tentar sincronizar tabelas!', err)
        process.exitCode = 1
    } finally {
        await conn.close()
        console.log('Fechando conexão com o banco de dados...')
    }
}

syncDataBase()