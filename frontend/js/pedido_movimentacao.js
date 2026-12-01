const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token && localStorage.getItem('admin') === 'true')

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

const btn = document.getElementById('btn_listar')

btn.form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!acessoPermitido) return
    btn.disabled = true

    fetch('http://localhost:3000/pedidos', {
        headers: { Authorization: 'Bearer ' + token }
    }).then(lerResposta)
        .then(dados => criarTabela(
            ['Pedido', 'Cliente', 'Data', 'Itens', 'Total', 'Status', 'Entrega', 'Status da entrega'],
            dados.map(pedido => [
                pedido.codPedido,
                pedido.idUsuario,
                new Date(pedido.data).toLocaleDateString('pt-BR'),
                (pedido.ItemPedidos || []).map(item => item.quantidade + ' × ' + (item.Produto?.nome || item.idProduto) + ' (' + moeda(item.precoUnit) + ')').join(', '),
                moeda(pedido.valorTotal),
                pedido.status,
                pedido.Entrega?.codEntrega,
                statusEntrega(pedido.Entrega?.status)
            ]),
            resposta
        ))
        .catch(erro => { resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message })
        .finally(() => { btn.disabled = false })
})

function criarTabela(colunas, linhas, destino) {
    destino.replaceChildren()
    if (!linhas.length) {
        destino.textContent = 'Nenhum registro encontrado.'
        return
    }

    const caixa = document.createElement('div')
    caixa.className = 'tabela'
    const tabela = document.createElement('table')
    const cabecalho = tabela.createTHead().insertRow()
    for (const coluna of colunas) {
        const th = document.createElement('th')
        th.scope = 'col'
        th.textContent = coluna
        cabecalho.append(th)
    }

    const corpo = tabela.createTBody()
    for (const linha of linhas) {
        const tr = corpo.insertRow()
        for (const valor of linha) {
            const td = tr.insertCell()
            td.textContent = valor ?? '—'
        }
    }
    caixa.append(tabela)
    destino.append(caixa)
}

function statusEntrega(status) {
    const nomes = { AGUARDANDO_ENVIO: 'Aguardando envio', EM_TRANSITO: 'Em trânsito', ENTREGUE: 'Entregue' }
    return nomes[status] || '—'
}

function moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

async function lerResposta(res) {
    if (res.status === 401) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
        location.replace('./login.html')
    }

    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
