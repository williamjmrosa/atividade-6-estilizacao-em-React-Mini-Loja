import { useContext } from "react";
import styled from "styled-components";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import ProductCard from "./ProductCard";
import SkeletonCard from "./SkeletonCard";

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 2rem;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(3, 1fr);
  }
  @media (max-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
  @media (max-width: 480px) {
    grid-template-columns: repeat(1, 1fr);
  }
`;

export default function Cards({ isLoading }) {
    const { ListaProdutos } = useContext(CarrinhoContext);

    return (
        <Grid>
            {isLoading ? (
                Array.from({ length: 6 }).map((_, index) => <SkeletonCard key={index} />)
            ) : (
                ListaProdutos.map((produto) => <ProductCard key={produto.id} produto={produto} />)
            )}
        </Grid>
    );
}