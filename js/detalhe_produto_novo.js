/**
 * FB Móveis e Eletros - Lógica de Detalhes do Produto
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Capturar o ID da URL
    const params = new URLSearchParams(window.location.search);
    const produtoId = parseInt(params.get('id'));

    const loadingElement = document.getElementById('produto-carregando');
    const conteudoElement = document.getElementById('produto-conteudo');

    // 2. Verificar se o ID existe e se o array de produtos está disponível
    if (!produtoId || typeof produtosNovos === 'undefined') {
        exibirErro("Produto não encontrado ou base de dados offline.");
        return;
    }

    // 3. Buscar o produto no array
    const produto = produtosNovos.find(p => p.id === produtoId);

    if (produto) {
        preencherDetalhes(produto);
    } else {
        exibirErro("Desculpe, este produto não está mais disponível.");
    }

    // --- FUNÇÕES AUXILIARES ---

    function preencherDetalhes(p) {
        // Preencher textos simples
        document.getElementById('detalhe-nome').innerText = p.nome;
        document.getElementById('detalhe-estado').innerText = p.estado;
        document.getElementById('detalhe-preco').innerText = `R$ ${p.preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
        document.getElementById('detalhe-descricao').innerText = p.descricao;
        document.getElementById('bread-cat').innerText = p.subcategoria;

        // Foto Principal
        const fotoPrincipal = document.getElementById('foto-principal');
        fotoPrincipal.src = p.imagem[0];
        fotoPrincipal.alt = p.nome;

        // Galeria de Miniaturas
        const galeria = document.getElementById('galeria-fotos');
        galeria.innerHTML = ""; // Limpa galeria
        p.imagem.forEach((imgUrl, index) => {
            const thumb = document.createElement('img');
            thumb.src = imgUrl;
            thumb.className = index === 0 ? 'thumb active' : 'thumb';
            thumb.alt = `Miniatura ${index + 1}`;
            
            // Trocar imagem principal ao clicar
            thumb.addEventListener('click', () => {
                fotoPrincipal.src = imgUrl;
                document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                thumb.classList.add('active');
            });
            galeria.appendChild(thumb);
        });

        // Especificações (Lista Dinâmica)
        const listaSpec = document.getElementById('detalhe-especificacoes');
        listaSpec.innerHTML = "";
        
        // Mapeia o objeto de especificações
        if (p.especificacoes) {
            Object.entries(p.especificacoes).forEach(([chave, valor]) => {
                const li = document.createElement('li');
                // Formata objetos complexos como dimensões
                const valorTexto = typeof valor === 'object' ? JSON.stringify(valor).replace(/[{}"]/g, '') : valor;
                li.innerHTML = `<strong>${chave.toUpperCase()}:</strong> ${valorTexto}`;
                listaSpec.appendChild(li);
            });
        }

        // Link do WhatsApp Dinâmico
        const btnWhats = document.getElementById('btn-whatsapp');
        const mensagem = encodeURIComponent(`Olá! Vi o produto "${p.nome}" (Cód: ${p.id}) no site e gostaria de mais informações.`);
        btnWhats.href = `https://wa.me/5561993663961?text=${mensagem}`;

        // Mostrar conteúdo
        loadingElement.classList.add('hidden');
        conteudoElement.classList.remove('hidden');
    }

    function exibirErro(msg) {
        loadingElement.innerHTML = `<p style="color:red; font-weight:bold;">${msg}</p>
                                    <a href="produto_novo.html" style="color:var(--primary-color)">Voltar para a vitrine</a>`;
    }
});