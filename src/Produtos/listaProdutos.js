// const ListaProdutos = [
//     // Smartphones
//     {
//         id: 1,
//         nome: "Apple iPhone 15 Pro",
//         descricao: "Com design em titânio, o chip A17 Pro revolucionário e o sistema de câmera Pro mais poderoso em um iPhone.",
//         especificacoes: { "Tela": "6.1\" Super Retina XDR", "Processador": "A17 Pro", "Armazenamento": "256GB", "Câmera": "48MP" },
//         img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRgRdfGrttEwjtb1n3tbZeDXFUOytFBkOe8i1saKf1lMRVofdvZ9enmTuxmhQMga8CX_cnnlBkwUrC2NnBsRY7uZu2JrE7rzeYK3vrAQLNwdh59d7chS-QCmg",
//         preco: 9299.00,
//         tag: "Novo"
//     },
//     {
//         id: 2,
//         nome: "Samsung Galaxy S24 Ultra",
//         descricao: "Experimente o poder da Galaxy AI, uma câmera de 200MP e a S Pen integrada para máxima produtividade.",
//         especificacoes: { "Tela": "6.8\" AMOLED Dinâmico 2X", "Processador": "Snapdragon 8 Gen 3", "RAM": "12GB", "Câmera": "200MP" },
//         img: "https://gazin-images.gazin.com.br/tsU0-87772jZjoIvGLBmlmFbfPA=/1920x/filters:format(webp):quality(75)/https://gazin-marketplace.s3.amazonaws.com/midias/imagens/2024/06/smartphone-samsung-galaxy-s24-ultra-5g-octa-core-256gb-12gb-camera-200mp-com-ia-122406211849.jpg",
//         preco: 8999.00,
//         tag: "Promo"
//     },
//     // Notebooks
//     {
//         id: 3,
//         nome: "Dell XPS 13",
//         descricao: "Notebook premium com design ultrafino, tela InfinityEdge e performance excepcional para máxima produtividade.",
//         especificacoes: { "Tela": "13.4\" FHD+", "Processador": "Intel Core i7", "RAM": "16GB", "Armazenamento": "1TB SSD" },
//         img: "https://i.dell.com/is/image/DellContent/content/dam/ss2/product-images/dell-client-products/notebooks/xps-notebooks/9345/spi/platinum/touch-oled/notebook-xps-13-9345-oled-silver-campaign-hero-504x350-ng.psd?fmt=jpg&wid=570&hei=400",
//         preco: 10499.00,
//         tag: "Promo"
//     },
//     {
//         id: 4,
//         nome: "Apple MacBook Air M2",
//         descricao: "Incrivelmente fino e rápido, o MacBook Air com chip M2 oferece portabilidade e desempenho para o dia a dia.",
//         especificacoes: { "Tela": "13.6\" Liquid Retina", "Processador": "Chip M2", "RAM": "8GB Unificada", "Armazenamento": "256GB SSD" },
//         img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGTHuKXNdd3w4vTBoTyezjX8h0kEivSnPgZg&s",
//         preco: 9999.00,
//         tag: "Novo"
//     },
//     // Fones de Ouvido
//     {
//         id: 5,
//         nome: "Sony WH-1000XM5",
//         descricao: "Fones de ouvido sem fio com o melhor cancelamento de ruído do mercado, som de alta resolução e design confortável.",
//         especificacoes: { "Tipo": "Over-ear", "Cancelamento de Ruído": "Ativo", "Bateria": "30 horas", "Conectividade": "Bluetooth 5.2" },
//         img: "https://cdn.awsli.com.br/2500x2500/2549/2549769/produto/302135357/prancheta-1-1kqq0tibm9.jpg",
//         preco: 2299.90,
//         tag: "Promo"
//     },
//     {
//         id: 6,
//         nome: "Apple AirPods Pro (2ª geração)",
//         descricao: "Áudio Espacial Personalizado, cancelamento de ruído ativo aprimorado e um estojo de recarga MagSafe.",
//         especificacoes: { "Tipo": "In-ear", "Cancelamento de Ruído": "Ativo", "Bateria": "6 horas (fone)", "Chip": "H2" },
//         img: "https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-pro-2-hero-select-202409_FMT_WHH?wid=750&hei=556&fmt=jpeg&qlt=90&.v=1724041668836",
//         preco: 1899.00,
//         tag: "Novo"
//     },
//     // Smartwatches
//     {
//         id: 7,
//         nome: "Apple Watch Series 9",
//         descricao: "Seu parceiro ideal para uma vida saudável. Monitore seu oxigênio no sangue, faça um ECG e acompanhe seus treinos.",
//         especificacoes: { "Caixa": "45mm", "Tela": "Retina Sempre Ativa", "Processador": "S9 SiP", "Sensores": "Cardíaco, SpO2, ECG" },
//         img: "https://cdsassets.apple.com/live/7WUAS350/images/tech-specs/apple-watch-series-9.png",
//         preco: 4199.00,
//         tag: "Promo"
//     },
//     // Tablets
//     {
//         id: 8,
//         nome: "Samsung Galaxy Tab S9",
//         descricao: "Um tablet poderoso para trabalho e diversão, com a S Pen inclusa para máxima precisão e criatividade.",
//         especificacoes: { "Tela": "11\" AMOLED Dinâmica 2X", "Processador": "Snapdragon 8 Gen 2", "Armazenamento": "128GB", "Extras": "S Pen inclusa" },
//         img: "https://images.samsung.com/is/image/samsung/p6pim/br/sm-x710nzahzto/gallery/br-galaxy-tab-s-sm-x710nzahzto-front-graphite-538051520?$684_547_PNG$",
//         preco: 5999.00,
//         tag: "Novo"
//     },
    // Consoles de Videogame
    /*{
        id: 9,
        nome: "Sony PlayStation 5",
        descricao: "Experimente o carregamento ultrarrápido com o SSD de altíssima velocidade e uma imersão mais profunda com o controle DualSense.",
        especificacoes: { "Armazenamento": "825GB SSD", "Resolução Máxima": "8K", "Drive": "Blu-ray 4K UHD", "CPU": "AMD Zen 2" },
        img: "https://m.media-amazon.com/images/I/51dfg52K-cL._UF1000,1000_QL80_.jpg",
        preco: 4499.00
    },
    {
        id: 10,
        nome: "Microsoft Xbox Series X",
        descricao: "O Xbox mais rápido e poderoso de todos os tempos, com 12 teraflops de poder de processamento gráfico.",
        especificacoes: { "Armazenamento": "1TB SSD", "Resolução Máxima": "8K", "Drive": "Blu-ray 4K UHD", "CPU": "AMD Zen 2" },
        img: "https://m.media-amazon.com/images/I/516pVDAQMnL.jpg",
        preco: 4399.00
    },
    {
        id: 11,
        nome: "Nintendo Switch OLED",
        descricao: "Jogue em casa ou em qualquer lugar com uma tela OLED vibrante que faz as cores dos seus jogos saltarem.",
        especificacoes: { "Armazenamento": "64GB", "Tela": "7\" OLED", "Modos": "TV, Portátil, Semiportátil", "Controles": "Joy-Con" },
        img: "https://horizonplay.fbitsstatic.net/img/p/console-portatil-nintendo-switch-oled-mario-red-edition-jp-de-7-0-com-64gb-151966/338567.jpg?w=670&h=670&v=no-value",
        preco: 2399.00
    },
    // Câmeras
    {
        id: 12,
        nome: "Sony Alpha a7 IV",
        descricao: "Uma câmera híbrida revolucionária que redefine o padrão para fotógrafos e cinegrafistas, com sensor de 33MP e vídeo 4K 60p.",
        especificacoes: { "Sensor": "33MP Full-Frame", "Vídeo": "4K 60p", "Foco": "Real-time Eye AF", "Tipo": "Mirrorless" },
        img: "https://acdn-us.mitiendanube.com/stores/976/586/products/1634813219_img_16275741-63b080359968c71da216546119238017-1024-1024.jpg",
        preco: 15999.00
    },
    // Smart Home & TV
    {
        id: 13,
        nome: "LG OLED evo C3",
        descricao: "Experimente o preto puro e contraste infinito com a tecnologia OLED evo. Imagens e som perfeitos para o seu cinema em casa.",
        especificacoes: { "Tamanho": "55 polegadas", "Tecnologia": "OLED evo", "Resolução": "4K UHD", "Taxa de Atualização": "120Hz" },
        img: "https://www.lg.com/content/dam/channel/wcms/br/images/tv/oled83c3psa_awz_essp_br_c/gallery/TV-OLED-83-C3-A-Gallery-1600-01.jpg/jcr:content/renditions/thum-1600x1062.jpeg",
        preco: 7899.00
    },
    {
        id: 14,
        nome: "Amazon Echo Dot (5ª Geração)",
        descricao: "O smart speaker com Alexa de melhor som já lançado pela Amazon. Peça músicas, notícias e controle sua casa inteligente por voz.",
        especificacoes: { "Assistente": "Alexa", "Conectividade": "Wi-Fi, Bluetooth", "Som": "Alto-falante de 1.73\"", "Recursos": "Controle de casa inteligente" },
        img: "https://m.media-amazon.com/images/I/71xoR4A6q-L._UF894,1000_QL80_.jpg",
        preco: 399.00
    },
    // Acessórios de PC
    {
        id: 15,
        nome: "Logitech MX Master 3S",
        descricao: "Mouse de alta performance com rolagem eletromagnética MagSpeed, rastreamento em qualquer superfície e design ergonômico.",
        especificacoes: { "Sensor": "8K DPI Darkfield", "Conectividade": "Bluetooth, Logi Bolt", "Botões": "7", "Bateria": "70 dias" },
        img: "https://images6.kabum.com.br/produtos/fotos/359636/mouse-sem-fio-logitech-mx-master-3s-8000-dpi-bluetooth-usb-para-uso-em-qualquer-superficie-clique-silencioso-grafite-910-006561_1655986759_gg.jpg",
        preco: 599.90
    },
    {
        id: 16,
        nome: "Teclado Mecânico Keychron K2",
        descricao: "Um teclado mecânico sem fio compacto (75%) com layout para Mac e Windows e switches Gateron hot-swappable.",
        especificacoes: { "Layout": "75%", "Switches": "Gateron Brown", "Conectividade": "Bluetooth, USB-C", "Iluminação": "RGB" },
        img: "https://macmagazine.com.br/wp-content/uploads/2021/08/hero-1920x1024.png",
        preco: 789.00
    },
    // Leitores Digitais
    {
        id: 17,
        nome: "Amazon Kindle Paperwhite",
        descricao: "Leia em qualquer lugar com uma tela antirreflexo de 6,8”, temperatura de luz ajustável e design à prova d’água.",
        especificacoes: { "Tela": "6.8\" E-Ink", "Armazenamento": "16GB", "Iluminação": "Ajustável", "Resistência à Água": "IPX8" },
        img: "https://m.media-amazon.com/images/I/71PMhxKPb1L._UF1000,1000_QL80_.jpg",
        preco: 749.00
    },
    // Drones
    {
        id: 18,
        nome: "DJI Mini 3 Pro",
        descricao: "Um drone ultraleve e potente que captura vídeos incríveis em 4K/60fps com detecção de obstáculos tridirecional.",
        especificacoes: { "Peso": "< 249g", "Câmera": "4K/60fps", "Tempo de Voo": "34 minutos", "Sensores": "Detecção de obstáculos" },
        img: "https://cdn.awsli.com.br/600x1000/514/514723/produto/156746414/db53a82d72.jpg",
        preco: 6999.00
    },
    // Notebooks Gamer
    {
        id: 19,
        nome: "Asus ROG Zephyrus G14",
        descricao: "Desempenho para jogos de ponta em um chassi ultracompacto de 14 polegadas, com tela AniMe Matrix™.",
        especificacoes: { "Tela": "14\" QHD 120Hz", "Processador": "AMD Ryzen 9", "GPU": "NVIDIA RTX 4060", "RAM": "16GB DDR5" },
        img: "https://br.octoshop.com/cdn/shop/files/51syOrLqp1L._AC_SL1000.jpg?v=1739297786",
        preco: 13499.00
    },
    // Monitores
    {
        id: 20,
        nome: "Dell UltraSharp U2723QE",
        descricao: "Monitor 4K de 27 polegadas com tecnologia IPS Black para contraste excepcional e um hub USB-C para simplificar sua conexão.",
        especificacoes: { "Tamanho": "27 polegaddas", "Resolução": "4K (3840x2160)", "Painel": "IPS Black", "Conexão": "Hub USB-C" },
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTIyDv2GGW5Y8fRrYIYIrl0dLp-m-xViya72A&s",
        preco: 3899.00
    }*/
// ];
const ListaProdutos = [
    // Jogos
    {
        id: 1,
        nome: "Grand Theft Auto V",
        descricao: "Explore o vasto mundo de Los Santos e Blaine County em uma experiência que combina narrativa e jogabilidade de maneiras novas e emocionantes.",
        especificacoes: { "Plataforma": "PS5, PS4, Xbox Series X|S, Xbox One, PC", "Gênero": "Ação-Aventura", "Desenvolvedora": "Rockstar North" },
        img: "https://upload.wikimedia.org/wikipedia/pt/8/80/Grand_Theft_Auto_V_capa.png",
        preco: 149.90,
        tag: "Promo"
    },
    {
        id: 2,
        nome: "Hogwarts Legacy",
        descricao: "Viva o mundo bruxo como nunca antes. Estude em Hogwarts, faça aliados, lute contra bruxos das trevas e decida o destino do mundo mágico.",
        especificacoes: { "Plataforma": "PS5, Xbox Series X|S, PC, Nintendo Switch", "Gênero": "RPG de Ação", "Desenvolvedora": "Avalanche Software" },
        img: "https://portkeygamessupport.wbgames.com/hc/article_attachments/32815467711251",
        preco: 249.90,
        tag: "Promo"
    },
    {
        id: 3,
        nome: "Marvel's Spider-Man: Remastered",
        descricao: "Vista a máscara de um Peter Parker experiente e combata o crime e supervilões icônicos na Nova York da Marvel.",
        especificacoes: { "Plataforma": "PS5, PC", "Gênero": "Ação-Aventura", "Desenvolvedora": "Insomniac Games" },
        img: "https://cdn1.epicgames.com/offer/4bc43145bb8245a5b5cc9ea262ffbe0e/EGS_MarvelsSpiderManRemastered_InsomniacGamesNixxesSoftware_S2_1200x1600-76424286902489f4d9639ac9b735c2b2",
        preco: 229.00,
        tag: "Novo"
    },
    {
        id: 4,
        nome: "Marvel's Spider-Man: Miles Morales",
        descricao: "Acompanhe a ascensão de Miles Morales como um novo Spider-Man, dominando novos poderes para salvar sua casa em Nova York.",
        especificacoes: { "Plataforma": "PS5, PS4, PC", "Gênero": "Ação-Aventura", "Desenvolvedora": "Insomniac Games" },
        img: "https://assets.nuuvem.com/image/upload/t_boxshot_big/v1/products/62f3bad36e6ea9747680d06a/boxshots/zkjuhilxsqonghujzsgb.jpg",
        preco: 199.90,
        tag: "Promo"
    },
    {
        id: 5,
        nome: "Need for Speed Heat",
        descricao: "Corra de dia e arrisque tudo à noite em corridas de rua ilegais para construir sua reputação e chegar ao topo.",
        especificacoes: { "Plataforma": "PS4, Xbox One, PC", "Gênero": "Corrida", "Desenvolvedora": "Ghost Games" },
        img: "https://image.api.playstation.com/vulcan/ap/rnd/202210/3121/Xz6kd2CORZxe8JnfNJwvA35A.png",
        preco: 119.90,
        tag: "Promo"
    },
    {
        id: 6,
        nome: "Assassin's Creed Mirage",
        descricao: "Torne-se Basim, um astuto ladrão de rua em busca de respostas, nas vibrantes ruas da Bagdá do século IX.",
        especificacoes: { "Plataforma": "PS5, PS4, Xbox Series X|S, PC", "Gênero": "Ação-Aventura, Stealth", "Desenvolvedora": "Ubisoft Bordeaux" },
        img: "https://upload.wikimedia.org/wikipedia/pt/4/44/Assassin%27s_Creed_Mirage_Xbox_Series_X_capa_digital.png",
        preco: 179.90,
        tag: "Novo"
    },
    {
        id: 7,
        nome: "Assassin's Creed Odyssey",
        descricao: "Escreva sua própria odisseia épica e torne-se um herói espartano lendário na Grécia Antiga, um mundo moldado por deuses e homens.",
        especificacoes: { "Plataforma": "PS4, Xbox One, PC", "Gênero": "RPG de Ação", "Desenvolvedora": "Ubisoft Quebec" },
        img: "https://upload.wikimedia.org/wikipedia/en/9/99/ACOdysseyCoverArt.png",
        preco: 129.00,
        tag: "Promo"
    },
    {
        id: 8,
        nome: "Final Fantasy XV",
        descricao: "Junte-se ao príncipe Noctis e seus amigos em uma jornada épica para recuperar seu reino de um império implacável.",
        especificacoes: { "Plataforma": "PS4, Xbox One, PC", "Gênero": "RPG de Ação", "Desenvolvedora": "Square Enix" },
        img: "https://image.api.playstation.com/cdn/UP0082/CUSA01633_00/kzdAiZGWkY7vPpmkRetq7MhOOvtrkGgW.png",
        preco: 99.90,
        tag: "Novo"
    },
    {
        id: 9,
        nome: "Naruto Shippuden: Ultimate Ninja Storm 4",
        descricao: "Vivencie a Quarta Grande Guerra Ninja e batalhas épicas com um elenco gigantesco de personagens do universo de Naruto.",
        especificacoes: { "Plataforma": "PS4, Xbox One, PC, Nintendo Switch", "Gênero": "Luta", "Desenvolvedora": "CyberConnect2" },
        img: "https://image.api.playstation.com/cdn/UP0700/CUSA02412_00/2pfYJIXY2aTnMUe8eSET7YaxkOcUTbfm.png",
        preco: 89.90,
        tag: "Promo"
    }
];

export default ListaProdutos