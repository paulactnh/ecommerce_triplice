const verificarLogin = document.getElementById('verificar_log')
const token = localStorage.getItem('token')

if (token) {
    const sair = document.createElement('a')
    sair.href = './index.html'
    sair.textContent = 'Sair'
    sair.addEventListener('click', () => {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) localStorage.removeItem(chave)
    })
    const nome = document.createElement('span')
    nome.className = 'nome_conta'
    nome.textContent = localStorage.getItem('nomeCliente') || 'Minha conta'
    verificarLogin.append(nome, sair)
    document.getElementById('menu_usuario').hidden = false
    document.getElementById('menu_admin').hidden = localStorage.getItem('admin') !== 'true'
} else {
    const login = document.createElement('a')
    login.href = './html/login.html'
    login.textContent = 'Entrar'
    const cadastro = document.createElement('a')
    cadastro.href = './html/usuario_cadastrar.html'
    cadastro.textContent = 'Criar conta'
    verificarLogin.append(login, cadastro)
}

const resumo = document.getElementById('resumo_catalogo')
const colecoes = document.getElementById('lista_colecoes')

fetch('http://localhost:3000/produtos').then(lerResposta)
    .then(produtos => {
        const porCategoria = new Map()
        produtos.forEach(produto => {
            const categoria = produto.categoriaProduto
            if (categoria?.nome && !porCategoria.has(categoria.nome)) porCategoria.set(categoria.nome, produto)
        })
        const nomesColecoes = [...porCategoria.keys()].join(', ')
        resumo.textContent = produtos.length + ' artigos em ' + porCategoria.size +
            ' coleções' + (nomesColecoes ? ': ' + nomesColecoes + '.' : '.')
        colecoes.replaceChildren(...[...porCategoria.entries()].map(([nome, produto]) => criarColecao(nome, produto)))
    })
    .catch(erro => {
        resumo.textContent = 'Cristais, tarot, livros, ervas e objetos para criar seu próprio ritual.'
        colecoes.textContent = erro instanceof TypeError ? 'As coleções não puderam ser carregadas.' : erro.message
    })

function criarColecao(nome, produto) {
    const link = document.createElement('a')
    link.className = 'colecao_card'
    link.href = './html/produtos.html?categoria=' + encodeURIComponent(produto.idCategoria)
    link.setAttribute('aria-label', 'Ver produtos da coleção ' + nome)
    const imagem = document.createElement('img')
    imagem.src = urlDeImagem(produto.imagem)
    imagem.alt = ''
    imagem.loading = 'lazy'
    imagem.addEventListener('error', () => { imagem.hidden = true }, { once: true })
    const conteudo = document.createElement('span')
    conteudo.className = 'colecao_sobreposicao'
    const titulo = document.createElement('strong')
    titulo.textContent = nome
    const chamada = document.createElement('span')
    chamada.textContent = 'Explorar coleção'
    conteudo.append(titulo, chamada)
    link.append(imagem, conteudo)
    return link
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
