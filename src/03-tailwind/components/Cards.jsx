import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";

export default function Cards({ isLoading }) {
    const { ListaProdutos } = useContext(CarrinhoContext);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {isLoading ? (
                Array.from({ length: 6 }).map((_, index) => (
                    <SkeletonCard key={index} />
                ))
            ) : (
                ListaProdutos.map((produto) => (
                    <ProductCard key={produto.id} produto={produto} />
                ))
            )}
        </div>
    );
}