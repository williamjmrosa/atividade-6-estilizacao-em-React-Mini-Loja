import { useContext, useState } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";

export default function ProductCard({ produto }) {
    const { carrinho, setCarrinho } = useContext(CarrinhoContext);
    const [isLoading, setIsLoading] = useState(false);

    const handleAddToCart = () => {
        setIsLoading(true);

        setTimeout(() => {
            setCarrinho(prevCarrinho => prevCarrinho + 1);

            setIsLoading(false);
        }, 1000);
    };

    return (
        <div className="product-card" key={produto.id}>
            <div className="product-image">
                <img src={produto.img} alt={produto.nome} />
            </div>
            <div className="product-info">
                <h3 className="product-title">{produto.nome}</h3>
                <p className="product-description">{produto.descricao}</p>
                <p className={"product-tag " + produto.tag.toLowerCase()}>{produto.tag}</p>
                <div className="product-rating">
                    {'★'.repeat(Math.floor(produto.rating))}
                    {'☆'.repeat(5 - Math.floor(produto.rating))}
                    <span className="rating-value"> {produto.rating}</span>
                </div>
                <p className="product-price">R$ {produto.preco.toFixed(2)}</p>
                <button
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                    disabled={isLoading}
                >
                    {isLoading ? 'Adicionando...' : 'Adicionar ao Carrinho'}
                </button>
            </div>
        </div>
    );
}