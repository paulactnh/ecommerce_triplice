const resposta = document.getElementById('resposta')

document.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault()
    const formulario = e.currentTarget
    const botao = formulario.querySelector('button')
    const valores = Object.fromEntries(new FormData(formulario))
    botao.disabled = true
    try {
        const dados = await fetch('http://localhost:3000/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(valores)
        }).then(lerResposta)
        localStorage.setItem('token', dados.token)
        localStorage.setItem('nomeCliente', dados.nome)
        localStorage.setItem('admin', String(dados.admin))
        localStorage.setItem('adminPrincipal', String(dados.adminPrincipal))
        location.href = sessionStorage.getItem('aposLogin') || '../index.html'
        sessionStorage.removeItem('aposLogin')
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        botao.disabled = false
    }
})

async function lerResposta(res) {
    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
