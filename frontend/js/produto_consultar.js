const resposta = document.getElementById('resposta')
const codigo = document.getElementById('codigo')
const btn = document.getElementById('btn_consultar')

btn.addEventListener('click', consultarProduto)
codigo.addEventListener('keydown', evento => {
    if (evento.key === 'Enter' && !btn.disabled) consultarProduto()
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
    document.body.classList.add('produto_vitrine')
    document.getElementById('header_admin').hidden = true
    document.getElementById('header_loja').hidden = false
    document.querySelector('.pagina_produto > h1').textContent = 'Uma peça para o seu caminho'
    document.getElementById('busca_codigo').hidden = true
    document.querySelector('.voltar_catalogo').hidden = false
    document.querySelector('.rodape_loja').hidden = false
    if (!/^\d+$/.test(id)) {
        resposta.textContent = 'Produto não encontrado. Volte ao catálogo e escolha outro item.'
    } else {
        codigo.value = id
        consultarProduto()
    }
} else {
    document.querySelector('.pagina_produto > .sobretitulo').textContent = 'GESTÃO DA LOJA'
    document.querySelector('.pagina_produto > h1').textContent = 'Consultar produto'
    document.querySelector('.rodape_loja').remove()
}

function criarCard(produto) {
    const card = document.createElement('article')
    card.className = 'ficha_produto'
    const galeria = document.createElement('div')
    galeria.className = 'galeria_produto'
    const imagem = document.createElement('img')
    imagem.alt = produto.nome
    imagem.loading = 'eager'
    if (/^https?:\/\//i.test(produto.imagem)) imagem.src = produto.imagem
    galeria.append(imagem)

    const informacoes = document.createElement('section')
    informacoes.className = 'informacoes_produto'
    const categoria = document.createElement('p')
    categoria.className = 'categoria_detalhe'
    categoria.textContent = produto.categoriaProduto?.nome || 'Coleção Tríplice'
    const titulo = document.createElement('h2')
    titulo.textContent = produto.nome
    const preco = document.createElement('p')
    preco.className = 'preco_detalhe'
    preco.textContent = moeda(produto.preco)

    const estoque = produto.estoqueProduto?.quantidade || 0
    const disponibilidade = document.createElement('p')
    disponibilidade.className = estoque ? 'estoque_disponivel' : 'estoque_esgotado'
    disponibilidade.textContent = estoque ? 'Disponível para envio' : 'Temporariamente indisponível'
    const descricao = document.createElement('p')
    descricao.className = 'descricao_detalhe'
    descricao.textContent = produto.descricao || 'Uma peça escolhida para acompanhar seu espaço e suas práticas.'

    const uso = document.createElement('section')
    uso.className = 'modo_uso'
    const tituloUso = document.createElement('h3')
    tituloUso.textContent = 'Como aproveitar'
    const textoUso = document.createElement('p')
    textoUso.textContent = produto.modoDeUso || 'Escolha um lugar especial para esta peça.'
    uso.append(tituloUso, textoUso)

    const detalhes = document.createElement('ul')
    detalhes.className = 'detalhes_compra'
    for (const texto of ['Frete calculado no carrinho', 'Estoque atualizado na confirmação']) {
        const item = document.createElement('li')
        item.textContent = texto
        detalhes.append(item)
    }

    const acoes = document.createElement('div')
    acoes.className = 'acoes_produto'
    const seletorQuantidade = document.createElement('input')
    seletorQuantidade.type = 'number'
    seletorQuantidade.min = '1'
    seletorQuantidade.max = String(Math.max(estoque, 1))
    seletorQuantidade.value = '1'
    seletorQuantidade.disabled = !estoque
    seletorQuantidade.setAttribute('aria-label', 'Quantidade')
    const botao = document.createElement('button')
    botao.type = 'button'
    botao.textContent = 'Adicionar ao carrinho'
    botao.disabled = !estoque
    const aviso = document.createElement('p')
    aviso.className = 'aviso_produto'
    aviso.setAttribute('role', 'status')
    acoes.append(seletorQuantidade, botao)

    botao.addEventListener('click', async () => {
        botao.disabled = true
        try {
            const atual = await fetch('http://localhost:3000/produtos/' + produto.codProduto).then(lerResposta)
            const itens = lerCarrinho()
            const item = itens.find(linha => linha.idProduto === produto.codProduto)
            const unidades = seletorQuantidade.valueAsNumber
            const existente = item?.quantidade || 0
            if (!Number.isSafeInteger(unidades) || unidades < 1) throw new Error('Informe uma quantidade válida.')
            if (existente + unidades > (atual.estoqueProduto?.quantidade || 0)) throw new Error('Estoque insuficiente para essa quantidade.')
            if (item) item.quantidade += unidades
            else itens.push({ idProduto: produto.codProduto, quantidade: unidades })
            salvarCarrinho(itens)
            aviso.textContent = produto.nome + ' adicionado ao carrinho.'
        } catch (erro) {
            aviso.textContent = erro.message
        } finally {
            botao.disabled = false
        }
    })

    informacoes.append(categoria, titulo, preco, disponibilidade, descricao, uso, detalhes, acoes, aviso)
    card.append(galeria, informacoes)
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
