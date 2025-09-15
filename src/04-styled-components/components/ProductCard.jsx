import { useContext, useState } from "react";
import styled from "styled-components";
import { CarrinhoContext } from "../../context/CarrinhoContext";

// --- Styled Components ---
const CardWrapper = styled.div`
  background-color: ${({ theme }) => theme.cardBg};
  border-radius: 12px;
  box-shadow: ${({ theme }) => theme.shadow};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-5px);
  }
`;

const ImageWrapper = styled.div`
  aspect-ratio: 1 / 1;
  img {
    aspect-ratio: 1 / 1;
    width: 100%;
    height: 100%;
    object-fit: fill;
  }
`;

const InfoWrapper = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`;

const Title = styled.h3`
  font-size: 1.1rem;
  font-weight: 600;
  margin: 0 0 10px 0;
  line-height: 1.4;
  height: 3.08em; /* 2 linhas */
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const Description = styled.p`
  font-size: 0.875rem;
  color: ${({ theme }) => theme.text}B3; /* Cor do texto com 70% de opacidade */
  margin-bottom: 20px;
  line-height: 1.5;
  flex-grow: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
`;

const Tag = styled.p`
  display: inline-block;
  padding: 5px 12px;
  margin-bottom: 16px;
  border-radius: 999px;
  font-size: 0.8rem;
  font-weight: 700;
  line-height: 1;
  text-align: center;
  width: fit-content;
  background-color: ${({ theme, tagType }) => tagType === 'novo' ? theme.tagNovoBg : theme.tagPromoBg};
  color: ${({ theme, tagType }) => tagType === 'novo' ? theme.tagNovoText : theme.tagPromoText};
`;

const Price = styled.p`
  font-size: 1.5rem;
  font-weight: 600;
  color: ${({ theme }) => theme.highlight};
  margin-bottom: 20px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  background-color: ${({ theme }) => theme.highlight};
  color: ${({ theme, disabled }) => (disabled ? '#aaa' : (theme.body))};
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const Rating = styled.div`
  margin-bottom: 12px;
  color: #facc15;
  font-size: 2.1rem;

  span {
    font-size: 2.1rem;
    font-weight: 500;
    color: ${({ theme }) => theme.text}B3;
  }

  span:last-child {
    font-size: 1.1rem;
    font-weight: 500;
    margin-left: 0.2rem;
  }
`;

// --- React Component ---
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

    return (
        <CardWrapper>
            <ImageWrapper>
                <img src={produto.img} alt={produto.nome} />
            </ImageWrapper>
            <InfoWrapper>
                <Title>{produto.nome}</Title>
                <Description>{produto.descricao}</Description>
                <Tag tagType={produto.tag.toLowerCase()}>{produto.tag}</Tag>
                <Rating>
                    {'★'.repeat(Math.round(produto.rating))}
                    <span style={{color: '#d1d5db'}}>{'★'.repeat(5 - Math.round(produto.rating))}</span>
                    <span> {produto.rating}</span>
                </Rating>
                <Price>R$ {produto.preco.toFixed(2)}</Price>
                <Button onClick={handleAddToCart} disabled={isLoading}>
                    {isLoading ? 'Adicionando...' : 'Adicionar ao Carrinho'}
                </Button>
            </InfoWrapper>
        </CardWrapper>
    );
}