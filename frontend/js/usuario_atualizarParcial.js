const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token)

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

const resposta = document.getElementById('resposta')

let codUsuario
const formulario = document.querySelector('form')
formulario.querySelector('button').disabled = true
if (acessoPermitido) fetch('http://localhost:3000/usuarios/perfil', {
    headers: { Authorization: 'Bearer ' + token }
}).then(lerResposta)
    .then(dados => {
        codUsuario = dados.codUsuario
        formulario.querySelector('button').disabled = false
    })
    .catch(erro => { resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message })

preencherEndereco()

formulario.addEventListener('submit', async (e) => {
    e.preventDefault()
    if (!acessoPermitido || !codUsuario) return
    const formulario = e.currentTarget
    const botao = formulario.querySelector('button')
    const valores = Object.fromEntries(new FormData(formulario))
    botao.disabled = true
    try {
        for (const campo of Object.keys(valores)) {
            if (!valores[campo].trim()) delete valores[campo]
        }
        if (!Object.keys(valores).length) throw new Error('Informe pelo menos um campo.')
        if (valores.cpf && !cpfValido(valores.cpf)) throw new Error('Informe um CPF válido.')
        await fetch('http://localhost:3000/usuarios/' + codUsuario, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify(valores)
        }).then(lerResposta)
        resposta.textContent = 'Cadastro atualizado.'
        formulario.reset()
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        botao.disabled = false
    }
})

function cpfValido(valor) {
    const cpf = valor.replace(/[^\d]/g, '')
    if (!/^\d{11}$/.test(cpf) || /^(\d)\1{10}$/.test(cpf)) return false
    for (const posicao of [9, 10]) {
        let soma = 0
        for (let i = 0; i < posicao; i++) soma += Number(cpf[i]) * (posicao + 1 - i)
        if (Number(cpf[posicao]) !== (soma * 10 % 11) % 10) return false
    }
    return true
}

function preencherEndereco() {
    const campo = document.getElementById('cep')
    const formulario = campo.form
    let consulta = 0

    campo.addEventListener('change', async () => {
        const atual = ++consulta
        const valor = campo.value.trim()
        if (!valor) return
        const cep = valor.replace('-', '')
        if (!/^\d{8}$/.test(cep)) {
            resposta.textContent = 'Informe um CEP com oito dígitos.'
            return
        }

        try {
            const res = await fetch('https://viacep.com.br/ws/' + cep + '/json/')
            if (!res.ok) throw new Error('Consulta indisponível')
            const endereco = await res.json()
            if (consulta !== atual || campo.value.trim() !== valor) return
            if (endereco.erro) {
                resposta.textContent = 'CEP não encontrado. Confira o número ou preencha o endereço.'
                return
            }
            formulario.elements.rua.value = endereco.logradouro || ''
            formulario.elements.bairro.value = endereco.bairro || ''
            formulario.elements.cidade.value = endereco.localidade || ''
            resposta.textContent = 'Confira o endereço preenchido.'
        } catch {
            if (consulta === atual && campo.value.trim() === valor) {
                resposta.textContent = 'ViaCEP indisponível. Preencha o endereço manualmente.'
            }
        }
    })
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
