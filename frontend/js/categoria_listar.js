const resposta = document.getElementById('resposta')

fetch('http://localhost:3000/categorias').then(lerResposta)
    .then(dados => criarTabela(['C\u00f3digo', 'Nome', 'Descri\u00e7\u00e3o'],
        dados.map(categoria => [categoria.codCategoria, categoria.nome, categoria.descricao]), resposta))
    .catch(erro => { resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message })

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

async function lerResposta(res) {
    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
