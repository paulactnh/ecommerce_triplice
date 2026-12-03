const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token && localStorage.getItem('admin') === 'true')

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

let grafico

if (acessoPermitido) consultarRelatorio()

async function consultarRelatorio() {
    try {
        const dados = await fetch('http://localhost:3000/relatorios/vendas', {
            headers: { Authorization: 'Bearer ' + token }
        }).then(lerResposta)
        criarTabela(['Mês', 'Faturamento'], dados.map(item => [item.mes, moeda(item.total)]), resposta)
        grafico?.destroy()
        grafico = undefined
        if (dados.length && typeof Chart === 'undefined') {
            resposta.append(' Gráfico indisponível no momento.')
            return
        }
        if (dados.length) grafico = new Chart(document.getElementById('grafico'), {
            type: 'bar',
            data: {
                labels: dados.map(item => item.mes),
                datasets: [{
                    label: 'Faturamento (R$)',
                    data: dados.map(item => Number(item.total)),
                    backgroundColor: 'rgba(195, 142, 153, .78)',
                    borderColor: '#dfb969',
                    borderWidth: 1,
                    borderRadius: 8,
                    maxBarThickness: 56
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#fff0dc', usePointStyle: true, padding: 20 } },
                    tooltip: { backgroundColor: '#211923', borderColor: '#dfb969', borderWidth: 1, titleColor: '#fff0dc', bodyColor: '#f5e9e4', padding: 12, cornerRadius: 8 }
                },
                scales: {
                    x: { ticks: { color: '#ddc8d3' }, grid: { display: false }, border: { color: '#805c73' } },
                    y: { beginAtZero: true, ticks: { color: '#ddc8d3', callback: valor => 'R$ ' + valor }, grid: { color: '#a77f9126' }, border: { display: false } }
                }
            }
        })
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    }
}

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
