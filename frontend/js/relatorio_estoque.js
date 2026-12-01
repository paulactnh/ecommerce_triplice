const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token && localStorage.getItem('admin') === 'true')

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

const btn = document.getElementById('btn_consultar')
let grafico

btn.form.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (!acessoPermitido) return
    btn.disabled = true
    try {
        const dados = await fetch('http://localhost:3000/relatorios/estoque', {
            headers: { Authorization: 'Bearer ' + token }
        }).then(res => lerResposta(res, true))
        const produtos = await fetch('http://localhost:3000/produtos').then(lerResposta)
        criarTabela(['Produto', 'Código do produto', 'Código do estoque', 'Quantidade'],
            produtos.map(produto => [produto.nome, produto.codProduto, produto.Estoque?.codEstoque,
                produto.Estoque?.quantidade || 0]), resposta)
        grafico?.destroy()
        grafico = undefined
        if (dados.length && typeof Chart === 'undefined') {
            resposta.append(' Gráfico indisponível no momento.')
            return
        }
        if (dados.length) grafico = new Chart(document.getElementById('grafico'), {
            type: 'bar',
            data: {
                labels: dados.map(item => item.nome),
                datasets: [{
                    label: 'Unidades em estoque',
                    data: dados.map(item => Number(item.quantidade)),
                    backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--cor-grafico').trim()
                }]
            },
            options: { scales: { y: { beginAtZero: true } } }
        })
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        btn.disabled = false
    }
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

async function lerResposta(res, privada = false) {
    if (res.status === 401 && privada) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
        location.replace('./login.html')
    }

    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
