const token = localStorage.getItem('token')
const resposta = document.getElementById('resposta')

const tabela = document.getElementById('itens')
const valorSubtotal = document.getElementById('subtotal')
const total = document.getElementById('total')
const frete = document.getElementById('frete')
const freteDestino = document.getElementById('frete_destino')
const linhaFrete = document.getElementById('linha_frete')
const valorFrete = document.getElementById('valor_frete')
const checkout = document.getElementById('checkout')
const enderecoEntrega = document.getElementById('endereco_entrega')
const formEndereco = document.getElementById('form_endereco')
const finalizar = document.getElementById('btn_finalizar')
const acessar = document.getElementById('acessar')
let carregamento = 0
let enviando = false
let subtotalCentavosAtual = 0
let codUsuario
let enderecoSalvo
let enderecoModificado = false

async function listarCarrinho() {
    const consulta = ++carregamento
    const itens = lerCarrinho()
    subtotalCentavosAtual = 0
    checkout.hidden = true
    const colunas = ['Produto', 'Pre\u00e7o unit\u00e1rio', 'Quantidade', 'Estoque', 'Subtotal', 'Remover']
    finalizar.hidden = true
    acessar.hidden = true
    enderecoEntrega.hidden = true
    valorSubtotal.textContent = ''
    total.textContent = ''
    frete.textContent = ''
    freteDestino.textContent = 'Informe o CEP no endereço para calcular.'
    linhaFrete.hidden = true
    valorFrete.textContent = ''
    tabela.textContent = itens.length ? 'Carregando carrinho…' : 'O carrinho está vazio.'
    if (!itens.length) return

    let produtos
    try {
        produtos = await fetch('http://localhost:3000/produtos').then(lerResposta)
    } catch (erro) {
        if (consulta === carregamento) tabela.textContent = erro.message
        return
    }
    if (consulta !== carregamento) return

    const catalogo = new Map(produtos.map(produto => [produto.codProduto, produto]))
    let centavos = 0
    let disponivel = true
    const linhas = itens.map(item => {
        const produto = catalogo.get(item.idProduto)
        const estoque = produto?.estoqueProduto?.quantidade || 0
        const subtotal = produto ? Math.round(Number(produto.preco) * 100) * item.quantidade : 0
        centavos += subtotal
        if (item.quantidade > estoque) disponivel = false

        const quantidade = document.createElement('input')
        quantidade.type = 'number'
        quantidade.min = 1
        quantidade.max = estoque
        quantidade.step = 1
        quantidade.value = item.quantidade
        quantidade.disabled = !estoque || enviando
        quantidade.setAttribute('aria-label', 'Quantidade de ' + (produto?.nome || item.idProduto))
        quantidade.addEventListener('change', () => {
            if (enviando) return
            if (!quantidade.value || !quantidade.checkValidity()) {
                resposta.textContent = 'Informe uma quantidade entre 1 e ' + estoque + '.'
                quantidade.value = item.quantidade
                return
            }
            const atual = lerCarrinho()
            const linha = atual.find(linha => linha.idProduto === item.idProduto)
            if (linha) linha.quantidade = quantidade.valueAsNumber
            salvarCarrinho(atual)
            resposta.textContent = ''
            listarCarrinho()
        })

        const remover = document.createElement('button')
        remover.textContent = 'Remover'
        remover.disabled = enviando
        remover.addEventListener('click', () => {
            if (enviando) return
            salvarCarrinho(lerCarrinho().filter(linha => linha.idProduto !== item.idProduto))
            resposta.textContent = ''
            listarCarrinho()
        })
        const produtoVisual = document.createElement('div')
        produtoVisual.className = 'item_carrinho'
        if (produto?.imagem && /^https?:\/\//i.test(produto.imagem)) {
            const imagem = document.createElement('img')
            imagem.src = produto.imagem
            imagem.alt = ''
            imagem.loading = 'lazy'
            produtoVisual.append(imagem)
        }
        const nomeProduto = document.createElement('strong')
        nomeProduto.textContent = produto?.nome || 'Produto indisponível (' + item.idProduto + ')'
        produtoVisual.append(nomeProduto)
        return [produtoVisual,
            produto ? moeda(produto.preco) : '—', quantidade, estoque,
            produto ? moeda(subtotal / 100) : '—', remover]
    })

    criarTabela(colunas, linhas, tabela)
    checkout.hidden = false
    subtotalCentavosAtual = centavos
    valorSubtotal.textContent = moeda(centavos / 100)
    if (!disponivel) {
        frete.textContent = 'Ajuste ou remova os itens com estoque insuficiente.'
        return
    }
    if (!token) {
        frete.textContent = 'Entre para informar o endereço e calcular o frete.'
        acessar.hidden = false
        return
    }

    try {
        if (!enderecoSalvo) {
            const perfil = await fetch('http://localhost:3000/usuarios/perfil', {
                headers: { Authorization: 'Bearer ' + token }
            }).then(res => lerResposta(res, true))
            codUsuario = perfil.codUsuario
            enderecoSalvo = true
            for (const campo of formEndereco.elements) campo.value = perfil[campo.name] || ''
        }
        if (consulta !== carregamento) return
        enderecoEntrega.hidden = false
        const cotacao = await fetch('http://localhost:3000/pedidos/frete', {
            headers: { Authorization: 'Bearer ' + token }
        }).then(res => lerResposta(res, true))
        if (consulta !== carregamento) return
        valorFrete.textContent = moeda(cotacao.valor)
        linhaFrete.hidden = false
        total.textContent = moeda((centavos + Math.round(cotacao.valor * 100)) / 100)
        freteDestino.textContent = 'CEP de entrega: ' + cotacao.cep
        frete.textContent = enderecoModificado
            ? 'Endereço alterado. A cotação será atualizada ao confirmar.'
            : 'Valor estimado por região. Prazo não informado.'
        finalizar.hidden = false
    } catch (erro) {
        if (consulta === carregamento) frete.textContent = erro.message
    }
}

acessar.querySelector('a').addEventListener('click', () => sessionStorage.setItem('aposLogin', './carrinho.html'))

finalizar.addEventListener('click', async () => {
    if (!token || enviando) return
    const itens = lerCarrinho()
    if (!itens.length) return
    if (!formEndereco.reportValidity()) return
    const endereco = Object.fromEntries(new FormData(formEndereco))
    endereco.cep = endereco.cep.replace(/\D/g, '')

    enviando = true
    finalizar.disabled = true
    tabela.querySelectorAll('button, input').forEach(campo => { campo.disabled = true })
    formEndereco.querySelectorAll('input').forEach(campo => { campo.disabled = true })
    try {
        await fetch('http://localhost:3000/usuarios/' + codUsuario, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify(endereco)
        }).then(res => lerResposta(res, true))
        enderecoModificado = false
        const freteFinal = await fetch('http://localhost:3000/pedidos/frete', {
            headers: { Authorization: 'Bearer ' + token }
        }).then(res => lerResposta(res, true))
        valorFrete.textContent = moeda(freteFinal.valor)
        freteDestino.textContent = 'CEP de entrega: ' + freteFinal.cep
        frete.textContent = 'Cotação atualizada para o endereço informado.'
        linhaFrete.hidden = false
        total.textContent = moeda((subtotalCentavosAtual + Math.round(freteFinal.valor * 100)) / 100)
        const pedido = await fetch('http://localhost:3000/pedidos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + token },
            body: JSON.stringify({ itens, pagamento: 'SIMULADO' })
        }).then(res => lerResposta(res, true))
        const quantidades = new Map(itens.map(item => [item.idProduto, item.quantidade]))
        salvarCarrinho(lerCarrinho().map(item => ({
            idProduto: item.idProduto,
            quantidade: item.quantidade - (quantidades.get(item.idProduto) || 0)
        })).filter(item => item.quantidade > 0))
        resposta.textContent = 'Pedido ' + pedido.codPedido + ' confirmado. Total: ' + moeda(pedido.valorTotal) + '. '
        resposta.append(criarLink('Meus pedidos', './pedido_listar.html'))
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        enviando = false
        finalizar.disabled = false
        formEndereco.querySelectorAll('input').forEach(campo => { campo.disabled = false })
        listarCarrinho()
    }
})

formEndereco.addEventListener('input', () => {
    enderecoModificado = true
    frete.textContent = 'Endereço alterado. A cotação será atualizada ao confirmar.'
})

document.getElementById('cep_entrega').addEventListener('change', async e => {
    const cep = e.currentTarget.value.replace(/\D/g, '')
    if (!/^\d{8}$/.test(cep)) {
        resposta.textContent = 'Informe um CEP com oito dígitos.'
        return
    }
    try {
        const endereco = await fetch('https://viacep.com.br/ws/' + cep + '/json/').then(res => res.json())
        if (endereco.erro) throw new Error('CEP não encontrado.')
        formEndereco.elements.rua.value = endereco.logradouro || ''
        formEndereco.elements.bairro.value = endereco.bairro || ''
        formEndereco.elements.cidade.value = endereco.localidade || ''
        resposta.textContent = 'Endereço preenchido pelo CEP. Confira antes de confirmar.'
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'ViaCEP indisponível. Preencha o endereço manualmente.' : erro.message
    }
})

window.addEventListener('storage', (e) => {
    if (!enviando && e.key === 'carrinho') listarCarrinho()
})
listarCarrinho()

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
            if (valor instanceof Node) td.append(valor)
            else td.textContent = valor ?? '—'
        }
    }
    caixa.append(tabela)
    destino.append(caixa)
}

function criarLink(texto, url) {
    const link = document.createElement('a')
    link.textContent = texto
    link.href = url
    return link
}

function lerCarrinho() {
    try {
        const itens = JSON.parse(localStorage.getItem('carrinho'))
        return Array.isArray(itens) ? itens.filter(item => item &&
            Number.isSafeInteger(item.idProduto) && item.idProduto > 0 &&
            Number.isSafeInteger(item.quantidade) && item.quantidade > 0) : []
    } catch {
        return []
    }
}

function salvarCarrinho(itens) {
    localStorage.setItem('carrinho', JSON.stringify(itens))
}

function moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

async function lerResposta(res, privada = false) {
    if (res.status === 401 && privada) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
        sessionStorage.setItem('aposLogin', './carrinho.html')
        location.replace('./login.html')
    }

    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
