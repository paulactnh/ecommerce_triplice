const Usuario = require('../models/Usuario')
const bcrypt = require('bcrypt')
const { Op } = require('sequelize')

const campos = ['nome', 'email', 'senha', 'cpf', 'cep', 'rua', 'bairro', 'cidade']

const cadastrar = async (req, res) => {
    const valores = req.body || {}
    const { dados, mensagem } = validarDados(valores)
    if (mensagem) {
        return res.status(400).json({ message: mensagem })
    }

    try {
        const usuarioExistente = await Usuario.findOne({
            where: { [Op.or]: [{ email: dados.email }, { cpf: dados.cpf }] }
        })
        if (usuarioExistente) {
            return res.status(409).json({ message: 'E-mail ou CPF já cadastrado.' })
        }

        const senhaCripto = await bcrypt.hash(dados.senha, 12)
        const usuario = await Usuario.create({
            nome: dados.nome,
            email: dados.email,
            senha: senhaCripto,
            cpf: dados.cpf,
            cep: dados.cep,
            rua: dados.rua,
            bairro: dados.bairro,
            cidade: dados.cidade
        })
        return res.status(201).json(dadosPublicos(usuario))
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'E-mail ou CPF já cadastrado.' })
        }
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        console.error('Erro ao cadastrar usuário!', err)
        return res.status(500).json({ message: 'Erro ao cadastrar usuário!' })
    }
}

const consultar = async (req, res) => {
    const id = req.usuario.codUsuario

    try {
        const usuario = await Usuario.findByPk(id)
        if (!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado.' })
        }
        return res.status(200).json(dadosPublicos(usuario))
    } catch (err) {
        console.error('Erro ao consultar usuário!', err)
        return res.status(500).json({ message: 'Erro ao consultar usuário!' })
    }
}

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body || {}

    if (String(req.usuario.codUsuario) !== id) {
        return res.status(403).json({ message: 'Acesso restrito ao titular.' })
    }

    try {
        const usuario = await Usuario.findByPk(id)
        if (!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado.' })
        }

        const { dados, mensagem } = validarDados(valores, req.method === 'PATCH')
        if (mensagem) {
            return res.status(400).json({ message: mensagem })
        }

        const emailPrincipal = process.env.ADMIN_EMAIL?.trim().toLowerCase()
        if (dados.email && dados.email !== usuario.email &&
            (dados.email === emailPrincipal || usuario.email === emailPrincipal)) {
            return res.status(403).json({ message: 'O e-mail da conta administradora principal é fixo.' })
        }

        const identificadores = []
        if (dados.email) identificadores.push({ email: dados.email })
        if (dados.cpf) identificadores.push({ cpf: dados.cpf })

        if (identificadores.length) {
            const usuarioExistente = await Usuario.findOne({
                where: {
                    codUsuario: { [Op.ne]: id },
                    [Op.or]: identificadores
                }
            })
            if (usuarioExistente) {
                return res.status(409).json({ message: 'E-mail ou CPF já cadastrado.' })
            }
        }

        if (dados.senha) {
            dados.senha = await bcrypt.hash(dados.senha, 12)
        }
        await usuario.update(dados)
        return res.status(200).json(dadosPublicos(usuario))
    } catch (err) {
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(409).json({ message: 'E-mail ou CPF já cadastrado.' })
        }
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        console.error('Erro ao atualizar usuário!', err)
        return res.status(500).json({ message: 'Erro ao atualizar usuário!' })
    }
}

const promover = async (req, res) => {
    const emailPrincipal = process.env.ADMIN_EMAIL?.trim().toLowerCase()
    const valores = req.body || {}

    if (!emailPrincipal || !req.usuario.admin || req.usuario.email !== emailPrincipal) {
        return res.status(403).json({ message: 'Apenas a conta administradora principal pode promover usuários.' })
    }

    if (typeof valores.email !== 'string' || !/^\S+@[^\s@]+\.[^\s@]+$/.test(valores.email.trim())) {
        return res.status(400).json({ message: 'Informe o e-mail da conta cadastrada.' })
    }

    try {
        const email = valores.email.trim().toLowerCase()
        const usuario = await Usuario.findOne({ where: { email } })
        if (!usuario) {
            return res.status(404).json({ message: 'Usuário não encontrado.' })
        }
        if (usuario.admin) {
            return res.status(409).json({ message: 'Essa conta já é administradora.' })
        }
        await usuario.update({ admin: true })
        return res.status(200).json({ message: 'Conta promovida a administradora.' })
    } catch (err) {
        console.error('Erro ao promover usuário!', err)
        return res.status(500).json({ message: 'Erro ao promover usuário!' })
    }
}

function validarDados(valores, parcial = false) {
    const dados = {}
    for (const campo of campos) {
        if (parcial && !Object.hasOwn(valores, campo)) continue
        const valor = valores[campo]
        if (typeof valor !== 'string' || !valor.trim()) {
            return { mensagem: 'Preencha o campo ' + campo + '.' }
        }
        dados[campo] = campo === 'senha' ? valor : valor.trim()
    }

    if (dados.cpf) {
        dados.cpf = dados.cpf.replace(/[.\-]/g, '')
        if (!cpfValido(dados.cpf)) return { mensagem: 'CPF inválido.' }
    }
    if (dados.cep) {
        dados.cep = dados.cep.replace('-', '')
        if (!/^\d{8}$/.test(dados.cep)) return { mensagem: 'CEP inválido.' }
    }
    if (dados.email) {
        dados.email = dados.email.toLowerCase()
        if (!/^\S+@[^\s@]+\.[^\s@]+$/.test(dados.email)) return { mensagem: 'E-mail inválido.' }
    }
    if (dados.senha) {
        const tamanho = Buffer.byteLength(dados.senha)
        if (tamanho < 8 || tamanho > 72) {
            return { mensagem: 'A senha deve ter entre 8 e 72 bytes.' }
        }
    }

    return { dados }
}

function cpfValido(cpf) {
    if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false
    return [9, 10].every(posicao => {
        const soma = [...cpf.slice(0, posicao)].reduce((total, digito, i) => total + Number(digito) * (posicao + 1 - i), 0)
        return Number(cpf[posicao]) === (soma * 10 % 11) % 10
    })
}

function dadosPublicos(usuario) {
    const dados = usuario.toJSON()
    delete dados.senha
    return dados
}

module.exports = { cadastrar, consultar, atualizar, promover }