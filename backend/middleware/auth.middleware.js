const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

async function authMiddleware(req, res, next) {
    const [tipo, token] = (req.headers['authorization'] || '').split(' ')

    if (tipo !== 'Bearer' || !token) {
        return res.status(401).json({ message: 'Faça login para continuar.' })
    }

    try {
        const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] })
        const usuario = await Usuario.findByPk(payload.sub, {
            attributes: ['codUsuario', 'email', 'admin']
        })

        if (!usuario) {
            return res.status(401).json({ message: 'Sessão inválida.' })
        }

        req.usuario = usuario
        next()
    } catch (err) {
        if (err instanceof jwt.JsonWebTokenError) {
            return res.status(401).json({ message: 'Sessão inválida ou expirada.' })
        }
        next(err)
    }
}

module.exports = authMiddleware