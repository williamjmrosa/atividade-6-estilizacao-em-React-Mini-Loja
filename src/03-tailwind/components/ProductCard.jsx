import { useContext, useState } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";

export default function ProductCard({ produto }) {
    const { setCarrinho } = useContext(CarrinhoContext);
    const [isLoading, setIsLoading] = useState(false);

    const handleAddToCart = () => {
        setIsLoading(true);
        setTimeout(() => {
            setCarrinho(prev => prev + 1);
            setIsLoading(false);
        }, 1000);
    };

    const tagClasses = {
        novo: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
        promo: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-xl">
            {/* A imagem já está com aspect-ratio: 1/1 (square) por causa da classe 'aspect-square' */}
            <div className="aspect-square">
                <img src={produto.img} alt={produto.nome} className="w-full h-full aspect-square object-cover" />
            </div>
            <div className="p-6 flex flex-col flex-grow">
                {/* Ajuste no Título:
                  - h-14: Força a altura. (1.25rem de font-size * 1.4 de line-height * 2 linhas = 3.5rem = 56px = h-14)
                  - line-clamp-2: Garante o ellipsis se o texto for maior que 2 linhas.
                */}
                <h3 className="text-lg font-semibold leading-snug text-slate-900 dark:text-white line-clamp-2 h-14">{produto.nome}</h3>
                
                {/* Ajuste na Descrição:
                  - h-10: Força a altura. (0.875rem * 1.5 de line-height * 2 linhas = 2.625rem ~= 40px = h-10)
                  - flex-grow: Empurra o conteúdo abaixo para o fundo.
                */}
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 line-clamp-2 h-10 flex-grow">{produto.descricao}</p>
                
                <p className={`mt-4 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full self-start ${tagClasses[produto.tag.toLowerCase()]}`}>
                    {produto.tag}
                </p>
                <div className="mt-2 mb-3 flex items-center">
                    <div className="text-4xl text-yellow-400">
                        {'★'.repeat(Math.floor(produto.rating))}
                    </div>
                    <div className="text-4xl text-slate-300 dark:text-slate-600">
                        {'★'.repeat(5 - Math.floor(produto.rating))}
                    </div>
                    <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">
                        {produto.rating}
                    </span>
                </div>
                <p className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">R$ {produto.preco.toFixed(2)}</p>
                <button
                    onClick={handleAddToCart}
                    disabled={isLoading}
                    className="mt-6 w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Adicionando...' : 'Adicionar ao Carrinho'}
                </button>
            </div>
        </div>
    );
}