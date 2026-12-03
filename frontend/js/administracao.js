const token = localStorage.getItem('token')
const acessoPermitido = Boolean(token && localStorage.getItem('admin') === 'true')

if (acessoPermitido) {
    document.body.hidden = false
} else {
    location.replace(token ? '../index.html' : './login.html')
}

document.getElementById('promover').hidden = localStorage.getItem('adminPrincipal') !== 'true'

const botaoCarregar = document.getElementById('btn_carregar_catalogo')
const botaoImportar = document.getElementById('btn_importar_catalogo')
const respostaCatalogo = document.getElementById('resposta_catalogo')
const produtosCatalogo = document.getElementById('produtos_catalogo')
let catalogoCarregado = false

botaoCarregar.addEventListener('click', carregarCatalogo)
botaoImportar.addEventListener('click', importarCatalogo)

async function carregarCatalogo() {
    botaoCarregar.disabled = true
    botaoImportar.disabled = true
    respostaCatalogo.textContent = 'Carregando catálogo...'
    produtosCatalogo.replaceChildren()

    try {
        const produtos = await solicitarAPI('http://localhost:3000/administracao/catalogo-produtos')
        produtosCatalogo.replaceChildren(...produtos.map(criarCardCatalogo))
        catalogoCarregado = produtos.length > 0
        botaoImportar.disabled = !catalogoCarregado
        respostaCatalogo.textContent = catalogoCarregado
            ? produtos.length + ' produtos prontos para importação.'
            : 'O catálogo está vazio.'
    } catch (erro) {
        catalogoCarregado = false
        respostaCatalogo.textContent = erro.message
    } finally {
        botaoCarregar.disabled = false
    }
}

function criarCardCatalogo(produto) {
    const card = document.createElement('article')
    card.className = 'card'

    const imagem = document.createElement('img')
    imagem.src = produto.imagem
    imagem.alt = produto.nome
    imagem.loading = 'lazy'

    const titulo = document.createElement('h2')
    titulo.textContent = produto.nome

    const categoria = document.createElement('p')
    categoria.textContent = 'Categoria: ' + produto.categoria

    const descricao = document.createElement('p')
    descricao.textContent = produto.descricao

    const preco = document.createElement('p')
    preco.textContent = Number(produto.preco).toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL'
    })

    const estoque = document.createElement('p')
    estoque.textContent = 'Estoque inicial: ' + produto.quantidadeInicial

    card.append(imagem, titulo, categoria, descricao, preco, estoque)
    return card
}

async function importarCatalogo() {
    if (!catalogoCarregado || !acessoPermitido) return

    botaoImportar.disabled = true
    botaoCarregar.disabled = true
    respostaCatalogo.textContent = 'Importando produtos, categorias e estoques...'

    try {
        const resultado = await solicitarAPI(
            'http://localhost:3000/administracao/catalogo-produtos/importar-todos',
            { method: 'POST' }
        )
        const categorias = resultado.categoriasCriadas.map(categoria => categoria.nome)
        respostaCatalogo.textContent = resultado.produtos.length +
            ' produtos importados. ' +
            (categorias.length
                ? 'Categorias criadas: ' + categorias.join(', ') + '.'
                : 'As categorias já estavam cadastradas.')
        catalogoCarregado = false
        botaoCarregar.textContent = 'Carregar catálogo novamente'
        produtosCatalogo.replaceChildren()
    } catch (erro) {
        respostaCatalogo.textContent = erro.message
        botaoImportar.disabled = false
    } finally {
        botaoCarregar.disabled = false
    }
}

async function solicitarAPI(url, opcoes = {}) {
    const headers = { Authorization: 'Bearer ' + token }
    const configuracao = { method: opcoes.method || 'GET', headers }

    if (opcoes.body) {
        headers['Content-Type'] = 'application/json'
        configuracao.body = JSON.stringify(opcoes.body)
    }

    let res
    try {
        res = await fetch(url, configuracao)
    } catch {
        throw new Error('Não foi possível conectar à API.')
    }

    const dados = await res.json()
    if (res.status === 401) {
        for (const chave of ['token', 'nomeCliente', 'admin', 'adminPrincipal']) {
            localStorage.removeItem(chave)
        }
        location.replace('./login.html')
    }
    if (!res.ok) throw new Error(dados.message || 'Erro ao consultar a API.')
    return dados
}
