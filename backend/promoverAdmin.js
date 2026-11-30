const Usuario = require('./models/Usuario')
const conn = require('./db/conn')

async function promoverAdmin() {
    try {
        const email = process.env.ADMIN_EMAIL?.trim().toLowerCase()
        if (!email) {
            console.error('Preencha ADMIN_EMAIL no arquivo backend/.env.')
            process.exitCode = 1
            return
        }

        const usuario = await Usuario.findOne({ where: { email } })
        if (!usuario) {
            console.error('Cadastre a conta antes de promovê-la a administradora.')
            process.exitCode = 1
            return
        }

        await usuario.update({ admin: true })
        console.log('Conta promovida a administradora.')
    } catch (err) {
        console.error('Erro ao promover a conta:', err.name)
        process.exitCode = 1
    } finally {
        await conn.close()
    }
}

promoverAdmin()