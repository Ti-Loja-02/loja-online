// Dados fornecidos anteriormente
const dadosProdutos = [
  { "id": 1001, "sku": "GEL-BRA-002", "nome": "Geladeira Brastemp", "imagem": "imgHome/loja01.png", "link_produto": "produto.html?id=1001" },
  { "id": 1002, "sku": "FOG-BRA-004", "nome": "Fogão Brastemp", "imagem": "imgHome/loja02.png", "link_produto": "produto.html?id=1002" },
  { "id": 1003, "sku": "MAQ-LAV-001", "nome": "Máquina de Lavar", "imagem": "imgHome/loja01.png", "link_produto": "produto.html?id=1003" },
  { "id": 1004, "sku": "MIC-INOX-005", "nome": "Micro-ondas Inox", "imagem": "imgHome/loja02.png", "link_produto": "produto.html?id=1004" }
];

let indice = 0;

function inicializarLoja() {
    const container = document.getElementById('produtosDestaqueHome');
    if (!container) return;

    // Injeta os produtos do JSON no HTML
    container.innerHTML = dadosProdutos.map((p, i) => `
        <div class="product-slide ${i === 0 ? 'active' : ''}">
            <a href="${p.link_produto}" style="text-decoration: none; text-align: center;">
                <img src="${p.imagem}" alt="${p.nome}">
                <h3>${p.nome}</h3>
                <!--p style="color: #666;">SKU: ${p.sku}</p-->
                <!--b style="color: #27ae60;">Ver Detalhes</b-->
            </a>
        </div>
    `).join('');

    // Define o intervalo de 10 segundos para a troca
    setInterval(moverSlide, 10000);
}

function moverSlide() {
    const slides = document.querySelectorAll('.product-slide');
    if (slides.length === 0) return;

    // 1. O atual sai para a esquerda
    const slideAtual = slides[indice];
    slideAtual.classList.remove('active');
    slideAtual.classList.add('exit');

    // 2. Calcula o próximo
    indice = (indice + 1) % slides.length;

    // 3. O próximo entra vindo da direita
    const proximoSlide = slides[indice];
    proximoSlide.classList.remove('exit'); 
    proximoSlide.classList.add('active');

    // 4. Limpa a classe de saída após a animação terminar (0.8s)
    setTimeout(() => {
        slideAtual.classList.remove('exit');
    }, 3000);
}

// Inicia tudo ao carregar o DOM
document.addEventListener('DOMContentLoaded', inicializarLoja);