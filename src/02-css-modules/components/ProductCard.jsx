import { useContext, useState } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import styles from './ProductCard.module.css';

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

    const tagClassName = `${styles.productTag} ${styles[produto.tag.toLowerCase()]}`;

    return (
        <div className={styles.productCard}>
            <div className={styles.productImage}>
                <img src={produto.img} alt={produto.nome} />
            </div>
            <div className={styles.productInfo}>
                <h3 className={styles.productTitle}>{produto.nome}</h3>
                <p className={styles.productDescription}>{produto.descricao}</p>
                <p className={tagClassName}>{produto.tag}</p>
                <div className={styles.productRating}>
                    {'★'.repeat(Math.round(produto.rating))}
                    {'☆'.repeat(5 - Math.round(produto.rating))}
                    <span className={styles.ratingValue}> {produto.rating}</span>
                </div>
                <p className={styles.productPrice}>R$ {produto.preco.toFixed(2)}</p>
                <button
                    className={styles.addToCartBtn}
                    onClick={handleAddToCart}
                    disabled={isLoading}
                >
                    {isLoading ? 'Adicionando...' : 'Adicionar ao Carrinho'}
                </button>
            </div>
        </div>
    );
}