import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import ProductCard from "./ProductCard"; // Importe o novo componente

export default function Cards() {
    const { ListaProdutos } = useContext(CarrinhoContext);

    return (
        <div className="cards">
            {ListaProdutos.map((produto) => (
                <ProductCard key={produto.id} produto={produto} />
            ))}
        </div>
    );
}