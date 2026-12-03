const resposta = document.getElementById('resposta')
const lista = document.getElementById('produtos')
const categoria = document.getElementById('categoria')

document.querySelector('form').addEventListener('submit', evento => {
    evento.preventDefault()
    const filtros = new URLSearchParams()
    const nome = document.getElementById('nome').value.trim()
    if (nome) filtros.set('nome', nome)
    if (categoria.value) filtros.set('categoria', categoria.value)
    listarProdutos(filtros)
})

async function iniciarCatalogo() {
    try {
        const categorias = await fetch('http://localhost:3000/categorias').then(lerResposta)
        categorias.forEach(item => categoria.add(new Option(item.nome, item.codCategoria)))
    } catch {
        categoria.disabled = true
        categoria.options[0].textContent = 'Categorias indisponíveis'
    }

    const idCategoria = new URLSearchParams(location.search).get('categoria')
    if (idCategoria && [...categoria.options].some(opcao => opcao.value === idCategoria)) {
        categoria.value = idCategoria
        const filtros = new URLSearchParams()
        filtros.set('categoria', idCategoria)
        listarProdutos(filtros)
    } else {
        listarProdutos()
    }
}

let ultimaConsulta = 0
async function listarProdutos(filtros = new URLSearchParams()) {
    const consulta = ++ultimaConsulta
    lista.setAttribute('aria-busy', 'true')
    resposta.textContent = 'Carregando produtos...'
    try {
        const url = filtros.size
            ? 'http://localhost:3000/produtos/buscar?' + filtros
            : 'http://localhost:3000/produtos'
        const produtos = await fetch(url).then(lerResposta)
        if (consulta !== ultimaConsulta) return
        lista.replaceChildren(...produtos.map(criarCard))
        resposta.textContent = produtos.length ? produtos.length + ' produtos encontrados.' : 'Nenhum produto encontrado.'
    } catch (erro) {
        if (consulta === ultimaConsulta) {
            lista.replaceChildren()
            resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
        }
    } finally {
        if (consulta === ultimaConsulta) lista.removeAttribute('aria-busy')
    }
}

function criarCard(produto) {
    const card = document.createElement('article')
    card.className = 'card produto'
    const imagem = document.createElement('img')
    imagem.alt = produto.nome
    imagem.loading = 'lazy'
    const imagemUrl = urlDeImagem(produto.imagem)
    if (imagemUrl) imagem.src = imagemUrl

    const titulo = document.createElement('h2')
    const link = document.createElement('a')
    link.textContent = produto.nome
    link.href = './produto_consultar.html?id=' + produto.codProduto
    titulo.append(link)
    card.append(imagem, titulo)

    const textos = [produto.categoriaProduto?.nome, moeda(produto.preco),
        produto.estoqueProduto?.quantidade ? 'Disponíveis: ' + produto.estoqueProduto.quantidade : 'Sem estoque']
    for (const [indice, texto] of textos.entries()) {
        if (!texto) continue
        const p = document.createElement('p')
        p.textContent = texto
        if (indice === 0) p.className = 'categoria_produto'
        if (indice === 1) p.className = 'preco_produto'
        if (indice === 2) p.className = 'estoque_produto'
        if (texto === 'Sem estoque') p.setAttribute('role', 'status')
        card.append(p)
    }

    const botao = document.createElement('button')
    botao.type = 'button'
    botao.textContent = 'Adicionar ao carrinho'
    botao.disabled = !produto.estoqueProduto?.quantidade
    botao.addEventListener('click', async () => {
        botao.disabled = true
        try {
            const atual = await fetch('http://localhost:3000/produtos/' + produto.codProduto).then(lerResposta)
            const itens = lerCarrinho()
            const item = itens.find(linha => linha.idProduto === produto.codProduto)
            if ((item?.quantidade || 0) >= (atual.estoqueProduto?.quantidade || 0)) {
                throw new Error('Estoque insuficiente para ' + produto.nome + '.')
            }
            if (item) item.quantidade++
            else itens.push({ idProduto: produto.codProduto, quantidade: 1 })
            localStorage.setItem('carrinho', JSON.stringify(itens))
            aviso.textContent = 'Adicionado ao carrinho.'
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

function moeda(valor) {
    return Number(valor).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

function urlDeImagem(valor) {
    try {
        const url = new URL(valor)
        return ['http:', 'https:'].includes(url.protocol) ? url.href : ''
    } catch {
        return ''
    }
}

async function lerResposta(res) {
    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}

iniciarCatalogo()
