const Usuario = require('../models/Usuario')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const login = async (req, res) => {
    const valores = req.body || {}

    if (typeof valores.email !== 'string' || typeof valores.senha !== 'string' || Buffer.byteLength(valores.senha) > 72) {
        return res.status(400).json({ message: 'Informe e-mail e senha para realizar o login!' })
    }

    try {
        const usuario = await Usuario.findOne({
            where: { email: valores.email.trim().toLowerCase() }
        })

        if (!usuario || !await bcrypt.compare(valores.senha, usuario.senha)) {
            return res.status(401).json({ message: 'E-mail ou senha incorretos.' })
        }

        const token = jwt.sign({}, process.env.JWT_SECRET, {
            subject: String(usuario.codUsuario),
            expiresIn: '2h'
        })

        const emailPrincipal = process.env.ADMIN_EMAIL?.trim().toLowerCase()
        const adminPrincipal = Boolean(usuario.admin && usuario.email === emailPrincipal)

        return res.status(200).json({
            message: 'Login realizado com sucesso!',
            token: token,
            nome: usuario.nome,
            admin: usuario.admin,
            adminPrincipal: adminPrincipal
        })
    } catch (err) {
        console.error('Erro ao tentar fazer o login:', err)
        return res.status(500).json({ message: 'Erro ao tentar fazer o login!' })
    }
}

module.exports = { login }