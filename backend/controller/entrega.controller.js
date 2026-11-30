const Entrega = require('../models/Entrega')

const atualizar = async (req, res) => {
    const id = req.params.id
    const valores = req.body || {}

    try {
        const entrega = await Entrega.findByPk(id)
        if (!entrega) {
            return res.status(404).json({ message: 'Entrega não encontrada.' })
        }


        const status = valores.status
        if (!['AGUARDANDO_ENVIO', 'EM_TRANSITO', 'ENTREGUE'].includes(status)) {
            return res.status(400).json({ message: 'Status de entrega inválido.' })
        }
        await entrega.update({ status })
        return res.status(200).json(entrega)
    } catch (err) {
        if (err.name === 'SequelizeValidationError') {
            return res.status(400).json({ message: 'Os dados enviados são inválidos.' })
        }
        console.error('Erro ao atualizar entrega!', err)
        return res.status(500).json({ message: 'Erro ao atualizar entrega!' })
    }
}

module.exports = { atualizar }