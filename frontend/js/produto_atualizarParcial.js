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
        const codigo = valores.codigo
        delete valores.codigo
        for (const campo of Object.keys(valores)) {
            if (!valores[campo].trim()) delete valores[campo]
        }
        if (!Object.keys(valores).length) throw new Error('Informe pelo menos um campo.')
        await fetch('http://localhost:3000/produtos/' + codigo, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify(valores)
        }).then(lerResposta)
        resposta.textContent = 'Produto atualizado.'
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
