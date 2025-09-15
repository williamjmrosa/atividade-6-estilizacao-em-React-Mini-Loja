import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import ProductCard from "./ProductCard";
import styles from './Cards.module.css';

export default function Cards() {
    const { ListaProdutos } = useContext(CarrinhoContext);

    return (
        <div className={styles.cardsGrid}>
            {ListaProdutos.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
            ))}
        </div>
    );
}