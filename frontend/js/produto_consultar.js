const resposta = document.getElementById('resposta')

const codigo = document.getElementById('codigo')
const btn = document.getElementById('btn_consultar')

btn.addEventListener('click', consultarProduto)
codigo.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !btn.disabled) consultarProduto()
})

async function consultarProduto() {
    if (!codigo.reportValidity()) return

    btn.disabled = true
    try {
        resposta.replaceChildren()
        const produto = await fetch('http://localhost:3000/produtos/' + codigo.value).then(lerResposta)
        resposta.append(criarCard(produto))
    } catch (erro) {
        resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    } finally {
        btn.disabled = false
    }
}

const id = new URLSearchParams(location.search).get('id')
if (id) {
    codigo.value = id
    consultarProduto()
}

function criarCard(produto) {
    const card = document.createElement('article')
    card.className = 'card'
    const imagem = document.createElement('img')
    imagem.alt = produto.nome
    imagem.loading = 'lazy'
    if (/^https?:\/\//i.test(produto.imagem)) imagem.src = produto.imagem

    const titulo = document.createElement('h2')
    titulo.textContent = produto.nome
    card.append(imagem, titulo)

    const quantidade = produto.Estoque?.quantidade || 0
    const textos = [produto.Categoria?.nome, moeda(produto.preco),
        quantidade ? 'Disponíveis: ' + quantidade : 'Sem estoque']
    textos.push(produto.descricao, 'Modo de uso: ' + produto.modoDeUso)
    for (const texto of textos.filter(Boolean)) {
        const p = document.createElement('p')
        p.textContent = texto
        if (texto === 'Sem estoque') p.setAttribute('role', 'status')
        card.append(p)
    }

    const botao = document.createElement('button')
    botao.type = 'button'
    botao.textContent = 'Adicionar ao carrinho'
    botao.disabled = !quantidade
    botao.addEventListener('click', async () => {
        botao.disabled = true
        try {
            const atual = await fetch('http://localhost:3000/produtos/' + produto.codProduto).then(lerResposta)
            const itens = lerCarrinho()
            const item = itens.find(linha => linha.idProduto === produto.codProduto)
            const existente = item?.quantidade || 0
            if (existente >= (atual.Estoque?.quantidade || 0)) throw new Error('Estoque insuficiente para ' + produto.nome + '.')
            if (item) item.quantidade++
            else itens.push({ idProduto: produto.codProduto, quantidade: 1 })
            salvarCarrinho(itens)
            aviso.textContent = produto.nome + ' adicionado ao carrinho.'
        } catch (erro) {
            aviso.textContent = erro.message
        } finally {
            botao.disabled = false
        }
    })

    const aviso = document.createElement('p')
    aviso.setAttribute('role', 'status')
    card.append(botao, aviso)
    return card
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

async function lerResposta(res) {
    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
