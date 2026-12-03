var categorias = ['Todos', 'Ficção', 'Romance', 'Suspense', 'Fantasia', 'Mistério', 'Literatura brasileira', 'Não ficção'];
var livros = [
    ['Orgulho e Preconceito', 'Jane Austen', 'Romance', 39.90, '9780141439518'],
    ['O Pequeno Príncipe', 'Antoine de Saint-Exupéry', 'Ficção', 29.90, '9780156012195'],
    ['Alice no País das Maravilhas', 'Lewis Carroll', 'Fantasia', 34.90, '9780141439761'],
    ['Dom Casmurro', 'Machado de Assis', 'Literatura brasileira', 32.90, '9788535910663'],
    ['Sherlock Holmes', 'Arthur Conan Doyle', 'Mistério', 49.90, '9780140439076'],
    ['O Morro dos Ventos Uivantes', 'Emily Brontë', 'Romance', 42.90, '9780141439556'],
    ['Drácula', 'Bram Stoker', 'Suspense', 45.90, '9780141439846'],
    ['A Arte da Guerra', 'Sun Tzu', 'Não ficção', 24.90, '9781590302255']
];
var foto = 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=600&auto=format&fit=crop';
var pagina = document.body.dataset.pagina;
var parametros = new URLSearchParams(location.search);
var categoria = parametros.get('categoria') || 'Todos';
var busca = parametros.get('busca') || '';
var carrinho = JSON.parse(localStorage.getItem('leituraCarrinho') || '[]');

var links = '';
for (var i = 1; i < categorias.length; i++) {
    links += `<a href="produtos.html?categoria=${encodeURIComponent(categorias[i])}">${categorias[i]}</a>`;
}

function classeAtiva(nomePagina) {
    if (pagina === nomePagina) {
        return 'ativo';
    }
    return '';
}

document.querySelector('header').innerHTML = `
    <div class="conteudo">
        <div class="topo">
            <a class="logo" href="index.html">LEITURA<small>LIVRARIA DIGITAL</small></a>
            <form action="produtos.html" style="display:flex;flex:1">
                <input class="pesquisa" name="busca" placeholder="Buscar livros, autores, títulos..." aria-label="Pesquisar livros">
            </form>
            <nav class="menu">
                <a href="index.html" class="${classeAtiva('inicio')}">Início</a>
                <a href="produtos.html" class="${classeAtiva('produtos')}">Produtos</a>
                <a href="quem-somos.html" class="${classeAtiva('sobre')}">Quem Somos</a>
                <button class="carrinho" onclick="verCarrinho()" aria-label="Carrinho">🛒 <span id="quantidade">${carrinho.length}</span></button>
            </nav>
        </div>
    </div>
    <div class="categorias">
        <div class="conteudo">${links}<a href="produtos.html">Promoções</a></div>
    </div>`;

document.querySelector('footer').innerHTML = `
    <div class="conteudo">
        <h4>Contato</h4>
        <div class="detalhes">
            <span>E-mail: contato@leitura.example</span>
            <span>Livraria Digital • Projeto acadêmico</span>
            <span>© LEITURA</span>
        </div>
    </div>`;

function dinheiro(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function adicionar(indice) {
    carrinho.push(indice);
    localStorage.setItem('leituraCarrinho', JSON.stringify(carrinho));
    document.getElementById('quantidade').textContent = carrinho.length;
}

function verCarrinho() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio.');
        return;
    }
    var mensagem = '';
    var total = 0;
    for (var i = 0; i < carrinho.length; i++) {
        var livro = livros[carrinho[i]];
        mensagem += livro[0] + '\n';
        total += livro[3];
    }
    alert(mensagem + '\nTotal: ' + dinheiro(total));
}

function mostrarLivros() {
    var area = document.querySelector('.livros');
    if (!area) {
        return;
    }
    var lista = [];
    for (var i = 0; i < livros.length; i++) {
        var livro = livros[i];
        if ((categoria === 'Todos' || livro[2] === categoria) && livro.join(' ').toLowerCase().includes(busca.toLowerCase())) {
            lista.push(i);
        }
    }
    if (pagina === 'inicio') {
        lista = lista.slice(0, 6);
    }
    var ordem = document.querySelector('select');
    if (ordem && ordem.value === 'preco') {
        lista.sort(function(a, b) {
            return livros[a][3] - livros[b][3];
        });
    }
    area.innerHTML = '';
    for (var i = 0; i < lista.length; i++) {
        var indice = lista[i];
        var livro = livros[indice];
        area.innerHTML += `
            <article class="livro">
                <span class="oferta">OFERTA</span>
                <img src="https://covers.openlibrary.org/b/isbn/${livro[4]}-M.jpg" alt="Capa de ${livro[0]}" onerror="this.onerror=null;this.src='${foto}'">
                <h3>${livro[0]}</h3>
                <p>${livro[1]}</p>
                <p>${livro[2]}</p>
                <strong>${dinheiro(livro[3])}</strong>
                <button onclick="adicionar(${indice})">Adicionar ao carrinho</button>
            </article>`;
    }
    if (lista.length === 0) {
        area.innerHTML = '<p class="vazio">Nenhum livro encontrado.</p>';
    }
    var botoes = document.querySelectorAll('.filtros button');
    for (var i = 0; i < botoes.length; i++) {
        if (botoes[i].textContent === categoria) {
            botoes[i].classList.add('selecionado');
        } else {
            botoes[i].classList.remove('selecionado');
        }
    }
}

var filtros = document.querySelector('.filtros');
if (filtros) {
    filtros.innerHTML = '<h3>Filtros</h3>';
    for (var i = 0; i < categorias.length; i++) {
        filtros.innerHTML += `<button>${categorias[i]}</button>`;
    }
    var botoes = document.querySelectorAll('.filtros button');
    for (var i = 0; i < botoes.length; i++) {
        botoes[i].onclick = function() {
            categoria = this.textContent;
            mostrarLivros();
        };
    }
    document.querySelector('select').onchange = mostrarLivros;
}

document.querySelector('.pesquisa').value = busca;
mostrarLivros();

var formulario = document.getElementById('contato');
if (formulario) {
    formulario.onsubmit = function(evento) {
        evento.preventDefault();
        document.getElementById('resposta').textContent = 'Formulário validado! Demonstração sem envio ao servidor.';
        formulario.reset();
    };
}
