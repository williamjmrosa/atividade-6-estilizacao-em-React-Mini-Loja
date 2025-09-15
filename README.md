# Desafio de Estilização em React: 4 Abordagens

Este projeto é um estudo prático e comparativo das quatro principais metodologias de estilização em aplicações React modernas. O objetivo é implementar a mesma interface de uma loja de produtos utilizando:

1.  **CSS Global Tradicional**
2.  **CSS Modules**
3.  **Tailwind CSS (Utility-First)**
4.  **Styled-Components (CSS-in-JS)**

Cada implementação vive em sua própria rota, permitindo uma comparação direta de estrutura de código, manutenibilidade e experiência de desenvolvimento.

## Funcionalidades Implementadas

A interface construída para cada abordagem inclui:

-   **Navbar Fixa:** Com logo, um botão para alternar entre temas **claro/escuro** e um indicador de itens no carrinho.
-   **Tema (Dark Mode):** O estado do tema (claro ou escuro) é global e persistido no `localStorage`.
-   **Grid de Produtos Responsivo:** O layout dos cards se adapta a diferentes tamanhos de tela, seguindo os breakpoints:
    -   `≤ 480px`: 1 coluna
    -   `481px – 768px`: 2 colunas
    -   `769px – 1024px`: 3 colunas
    -   `≥ 1025px`: 4 colunas
-   **Card de Produto Completo:** Inclui imagem com proporção 1:1, título e descrição com limite de 2 linhas (ellipsis), tag de status ("Novo" ou "Promo"), avaliação por estrelas (★) e preço.
-   **Estados Interativos:**
    -   **Hover:** Efeito de elevação nos cards.
    -   **Loading:**
        -   Um **skeleton loader** é exibido ao carregar a página para evitar *layout shift*.
        -   O botão "Adicionar ao Carrinho" possui um estado de carregamento individual.

## Tecnologias Utilizadas

-   **Framework:** [React](https://reactjs.org/) (v19)
-   **Build Tool:** [Vite](https://vitejs.dev/)
-   **Roteamento:** [React Router DOM](https://reactrouter.com/) (v6)
-   **Gerenciamento de Estado Global:** React Context API (para o tema e para o carrinho).
-   **Estilização:**
    -   CSS Global
    -   CSS Modules
    -   Tailwind CSS (v3)
    -   Styled-Components

## Estrutura do Projeto

O projeto está organizado em rotas, cada uma contendo a implementação de uma das abordagens de estilização.

```text
/src
|
├── 01-css-global/      # Versão com CSS Global
│   ├── components/     # Componentes (Navbar, ProductCard, etc.)
│   └── Home.jsx
|
├── 02-css-modules/     # Versão com CSS Modules
│   ├── components/     # Cada componente tem seu .jsx e .module.css
│   └── Home.jsx
|
├── 03-tailwind/        # Versão com Tailwind CSS
│   ├── components/     # Componentes estilizados com classes utilitárias
│   └── Home.jsx
|
├── 04-styled-components/ # Versão com Styled-Components
│   ├── components/     # Componentes criados com a função `styled`
│   └── Home.jsx
|
├── components/         # Componentes compartilhados (Navbar principal)
├── context/            # Contextos globais (ThemeContext, CarrinhoContext)
├── css/                # Arquivos de estilo base (global.css, tailwind.css)
├── layouts/            # Componentes de layout para cada rota
└── Produtos/           # Mock de dados dos produtos
```

## Como Executar o Projeto

1.  **Clone o repositório:**
    ```bash
    git clone https://github.com/williamjmrosa/atividade-6-estilizacao-em-React-Mini-Loja.git
    cd atividade-6-estilizacao-em-React-Mini-Loja
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

4.  Abra [http://localhost:5173](http://localhost:5173) (ou a porta indicada no terminal) para ver o resultado. Navegue entre as diferentes rotas para comparar as implementações.

---
_Este projeto foi desenvolvido como um exercício prático para aprofundar os conhecimentos em estratégias de estilização no ecossistema React._