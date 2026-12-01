const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token && localStorage.getItem('admin') === 'true')

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault()
    if (!acessoPermitido) return
    const formulario = e.currentTarget
    const botao = formulario.querySelector('button')
    const valores = Object.fromEntries(new FormData(formulario))
    botao.disabled = true
    try {
        valores.idProduto = Number(valores.idProduto)
        valores.quantidade = Number(valores.quantidade)
        const dados = await fetch('http://localhost:3000/estoque', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify(valores)
        }).then(lerResposta)
        resposta.textContent = 'Estoque cadastrado. Código: ' + dados.codEstoque
        formulario.reset()
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        botao.disabled = false
    }
})

async function lerResposta(res) {
    if (res.status === 401) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
        location.replace('./login.html')
    }

    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
