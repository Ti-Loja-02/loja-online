document.addEventListener('DOMContentLoaded', () => {
    const gridProdutos = document.getElementById('products-grid');
    const searchInput = document.querySelector('.search-input');
    const semResultados = document.getElementById('sem-resultados');
    const searchForm = document.querySelector('.search-container');

    // --- 1. RENDERIZAÇÃO ---
    function renderizarProdutos(lista) {
        if (!gridProdutos) return;
        gridProdutos.innerHTML = ""; 

        lista.forEach(produto => {
            const card = document.createElement('article');
            card.className = 'card-produto';

            // ATRIBUTOS DE BUSCA (Invisíveis para o usuário, mas lidos pelo JS)
            card.setAttribute('data-id', produto.id);
            card.setAttribute('data-categoria', produto.categoria.toLowerCase());
            card.setAttribute('data-subcategoria', produto.subcategoria.toLowerCase());

            card.innerHTML = `
                <div class="img-container">
                    <img src="${produto.imagem[0]}" alt="${produto.nome}" loading="lazy">
                </div>
                <div class="card-info">
                    <small class="cod-produto">Cód: ${produto.id}</small>
                    <h3>${produto.nome}</h3>
                    <span class="badge-estado">${produto.estado}</span>
                    <p class="preco">R$ ${produto.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</p>
                    <p class="descricao-curta">${produto.descricao}</p>
                    <a href="detalhe_produto_usado.html?id=${produto.id}" class="btn-comprar">Ver Detalhes</a>
                </div>
            `;
            gridProdutos.appendChild(card);
        });
    }

    // --- 2. BUSCA MULTI-PARÂMETRO COM DEBOUNCE ---
    if (searchInput) {
        let debounceTimer;
        searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            const termo = e.target.value.trim().toLowerCase();

            debounceTimer = setTimeout(() => {
                filtrarProdutos(termo);
            }, 300);
        });
    }

    function filtrarProdutos(termo) {
        const cards = document.querySelectorAll('.card-produto');
        let encontrouAlgum = false;

        cards.forEach(card => {
            const nome = card.querySelector('h3').innerText.toLowerCase();
            const id = card.getAttribute('data-id');
            const cat = card.getAttribute('data-categoria');
            const subcat = card.getAttribute('data-subcategoria');

            // Lógica de busca em múltiplos campos
            if (nome.includes(termo) || id.includes(termo) || cat.includes(termo) || subcat.includes(termo)) {
                card.style.display = 'flex';
                encontrouAlgum = true;
            } else {
                card.style.display = 'none';
            }
        });

        // Feedback visual
        if (semResultados) {
            !encontrouAlgum && termo !== "" ? semResultados.classList.remove('hidden') : semResultados.classList.add('hidden');
        }
    }

    // --- 3. INICIALIZAÇÃO ---
    // Seleciona a lista disponível: prioriza `produtosUsado`, senão `produtosNovos`
    const listaInicial = (typeof produtosUsado !== 'undefined')
        ? produtosUsado
        : (typeof produtosUsado !== 'undefined' ? produtosUsado : []);

    renderizarProdutos(listaInicial);

    // Global para o botão de limpar (verifica existência de `searchInput`)
    window.limparBusca = function() {
        if (!searchInput) return;
        searchInput.value = '';
        filtrarProdutos('');
        searchInput.focus();
    };

    if (searchForm) searchForm.addEventListener('submit', (e) => e.preventDefault());
});