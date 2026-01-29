/**
 * Array de Produtos - FB Móveis e Eletros
 * Padrão de dados para Novos e Usados 
 * COD 2001 - 2301
 */
const produtosNovos = [
//2001
    {
        id: 2001,
        sku: "Aparador Belicíma",
        nome: "Aparador Belicíma",
        categoria: "Sala/Jantar",
        subcategoria: "aparador",
        preco: 440.00,
        estado: "Novo (Embalagem Original)",
        imagem: [
            "imgNovo/aparador/aparador_belicima.png",
            "imgNovo/aparador/aparador_configuracao.png"
            
        ],
        descricao: " Aparador Belicima: design moderno com acabamento sofisticado, ideal para valorizar qualquer ambiente.",
        especificacoes: {
            cor: ["Cinamomo/Off white"],
            dimensoes: { altura: "85cm", largura: "120cm", profundidade: "36cm" },
            //voltagem: "110v/220v"
        }
    },

    {
        id: 2002,
        sku: "Aparador 4000",
        nome: "Aparador 4000",
        categoria: "aparador",
        subcategoria: "novo",
        preco: 398.00,
        estado: "Movéis JB.Bachara",
        imagem: [
            "imgNovo/aparador/aparador-a-4000.png",
            "imgNovo/aparador/aparador-b-4000.png",
            "imgNovo/aparador/aparador-c-4000.png"
            
        ],
        descricao: " Aparador 4000: sofisticação e praticidade em um só móvel.",
        especificacoes: {
            cor: ["Nature", "Nature/Off White", "Off White"],
            dimensoes: { altura: "74,5cm ", largura: "70cm ", profundidade: "36cm " },
            //voltagem: "110v/220v"
        }
    },

    {
        id: 2301,
        sku: "GEL-BRA-FROST-002",
        nome: "Geladeira Brastemp Frost Free",
        categoria: "novos",
        subcategoria: "Geladeiras",
        preco: 950.00,
        estado: "Usado (Excelente)",
        imagem: [
            "img/geladeira-usada-frente.jpg",
            "img/geladeira-usada-lado.jpg",
            "img/geladeira-usada-interno.jpg"
        ],
        descricao: "Geladeira em perfeito estado, revisada e com garantia de 3 meses.",
        especificacoes: {
            cor: ["Branco", "Inox"],
            dimensoes: { largura: 70, altura: 180, profundidade: 65 },
            voltagem: "110v/220v"
        }
    },

    {
        id: 2023,
        sku: "GEL-BRA-FROST-002",
        nome: "Geladeira Brastemp Frost Free",
        categoria: "novos",
        subcategoria: "Geladeiras",
        preco: 950.00,
        estado: "Usado (Excelente)",
        imagem: [
            "img/geladeira-usada-frente.jpg",
            "img/geladeira-usada-lado.jpg",
            "img/geladeira-usada-interno.jpg"
        ],
        descricao: "Geladeira em perfeito estado, revisada e com garantia de 3 meses.",
        especificacoes: {
            cor: ["Branco", "Inox"],
            dimensoes: { largura: 70, altura: 180, profundidade: 65 },
            voltagem: "110v/220v"
        }
    },

    {
        id: 5523,
        sku: "GEL-BRA-FROST-002",
        nome: "Geladeira Brastemp Frost Free",
        categoria: "novos",
        subcategoria: "Geladeiras",
        preco: 950.00,
        estado: "Usado (Excelente)",
        imagem: [
            "img/geladeira-usada-frente.jpg",
            "img/geladeira-usada-lado.jpg",
            "img/geladeira-usada-interno.jpg"
        ],
        descricao: "Geladeira em perfeito estado, revisada e com garantia de 3 meses.",
        especificacoes: {
            cor: ["Branco", "Inox"],
            dimensoes: { largura: 70, altura: 180, profundidade: 65 },
            voltagem: "110v/220v"
        }
    },

    {
        id: 8901,
        sku: "GEL-BRA-FROST-002",
        nome: "Geladeira Brastemp Frost Free",
        categoria: "novos",
        subcategoria: "Geladeiras",
        preco: 950.00,
        estado: "Usado (Excelente)",
        imagem: [
            "img/geladeira-usada-frente.jpg",
            "img/geladeira-usada-lado.jpg",
            "img/geladeira-usada-interno.jpg"
        ],
        descricao: "Geladeira em perfeito estado, revisada e com garantia de 3 meses.",
        especificacoes: {
            cor: ["Branco", "Inox"],
            dimensoes: { largura: 70, altura: 180, profundidade: 65 },
            voltagem: "110v/220v"
        }
    },

    {
        id: 20016,
        sku: "GEL-BRA-FROST-002",
        nome: "Geladeira Brastemp Frost Free",
        categoria: "novos",
        subcategoria: "Geladeiras",
        preco: 950.00,
        estado: "Usado (Excelente)",
        imagem: [
            "img/geladeira-usada-frente.jpg",
            "img/geladeira-usada-lado.jpg",
            "img/geladeira-usada-interno.jpg"
        ],
        descricao: "Geladeira em perfeito estado, revisada e com garantia de 3 meses.",
        especificacoes: {
            cor: ["Branco", "Inox"],
            dimensoes: { largura: 70, altura: 180, profundidade: 65 },
            voltagem: "110v/220v"
        }
    },
    // Adicione os próximos IDs (2002, 2003...) alterando os valores conforme o produto
];