const resposta = document.getElementById('resposta')

const verificar_log = document.getElementById('verificar_log')
const token = localStorage.getItem('token')

if (token) {
    const sair = document.createElement('a')
    sair.href = './index.html'
    sair.textContent = 'Logout'
    sair.addEventListener('click', () => {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
    })

    const nome = document.createElement('span')
    nome.className = 'titulo_menu'
    nome.textContent = localStorage.getItem('nomeCliente') || 'Meu perfil'
    verificar_log.append(sair, nome)
    document.getElementById('menu_usuario').hidden = false
    document.getElementById('menu_admin').hidden = localStorage.getItem('admin') !== 'true'
} else {
    const login = document.createElement('a')
    login.href = './html/login.html'
    login.textContent = 'Login'
    verificar_log.append(login)
}

const lista = document.getElementById('produtos')
const categoria = document.getElementById('categoria')
let ultimaConsulta = 0

async function listarProdutos(filtros = new URLSearchParams()) {
    const consulta = ++ultimaConsulta
    try {
        const dados = await fetch(filtros.size
            ? 'http://localhost:3000/produtos/buscar?' + filtros
            : 'http://localhost:3000/produtos').then(lerResposta)
        if (consulta !== ultimaConsulta) return
        lista.replaceChildren(...dados.map(produto => criarCard(produto)))
        resposta.textContent = dados.length ? '' : 'Nenhum produto encontrado.'
    } catch (erro) {
        if (consulta === ultimaConsulta) resposta.textContent = erro instanceof TypeError ? 'Erro ao conectar com o servidor.' : erro.message
    }
}

document.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault()
    const filtros = new URLSearchParams()
    const nome = document.getElementById('nome').value.trim()
    if (nome) filtros.set('nome', nome)
    if (categoria.value) filtros.set('categoria', categoria.value)
    listarProdutos(filtros)
})

listarProdutos()
fetch('http://localhost:3000/categorias').then(lerResposta)
    .then(dados => dados.forEach(item => categoria.add(new Option(item.nome, item.codCategoria))))
    .catch(() => {
        categoria.disabled = true
        categoria.options[0].textContent = 'Categorias indisponíveis'
    })

function criarCard(produto) {
    const card = document.createElement('article')
    card.className = 'card'
    const imagem = document.createElement('img')
    imagem.alt = produto.nome
    imagem.loading = 'lazy'
    if (/^https?:\/\//i.test(produto.imagem)) imagem.src = produto.imagem

    const titulo = document.createElement('h2')
    titulo.append(criarLink(produto.nome, './html/produto_consultar.html?id=' + produto.codProduto))
    card.append(imagem, titulo)

    const quantidade = produto.Estoque?.quantidade || 0
    const textos = [produto.Categoria?.nome, moeda(produto.preco),
        quantidade ? 'Disponíveis: ' + quantidade : 'Sem estoque']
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

async function lerResposta(res) {
    const dados = await res.json()
    if (!res.ok) throw new Error(dados?.message || 'Erro ao processar a solicitação.')
    return dados
}
