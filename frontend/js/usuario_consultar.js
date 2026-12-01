const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token)

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

const btn = document.getElementById('btn_consultar')

btn.form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (!acessoPermitido) return
    btn.disabled = true

    fetch('http://localhost:3000/usuarios/perfil', {
        headers: { Authorization: 'Bearer ' + token }
    }).then(lerResposta)
        .then(dados => criarTabela(['Nome', 'E-mail', 'CPF', 'CEP', 'Rua', 'Bairro', 'Cidade'],
            [[dados.nome, dados.email, dados.cpf, dados.cep, dados.rua, dados.bairro, dados.cidade]], resposta))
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

async function lerResposta(res) {
    if (res.status === 401) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
        location.replace('./login.html')
    }

    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
