import { useState, useEffect } from "react";
import styled from "styled-components";
import Cards from "./components/Cards";

const HomeWrapper = styled.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 2rem;
`;

const WelcomeText = styled.p`
  text-align: center;
  margin-bottom: 2rem;
  color: ${({ theme }) => theme.text};
`;

export default function HomeStyled() {
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCarregando(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <HomeWrapper>
            <WelcomeText>Bem-vindo à nossa mini loja (Styled-Components)</WelcomeText>
            <Cards isLoading={carregando} />
        </HomeWrapper>
    );
}