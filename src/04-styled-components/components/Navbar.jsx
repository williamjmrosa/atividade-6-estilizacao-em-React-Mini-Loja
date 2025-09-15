import { NavLink } from "react-router-dom";
import { useContext } from "react";
import styled from "styled-components";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { ThemeContext } from "../../context/ThemeContext";

// --- Styled Components (aqui criamos nossos "blocos de estilo") ---
const NavWrapper = styled.nav`
  background-color: ${({ theme }) => theme.navbarBg};
  box-shadow: ${({ theme }) => theme.shadow};
  position: sticky;
  top: 0;
  z-index: 999;
  width: 100%;
`;

const NavContent = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 1rem;
  height: 64px;
`;

const NavLinks = styled.div``;
const NavActions = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const StyledNavLink = styled(NavLink)`
  text-decoration: none;
  font-weight: 500;
  color: ${({ theme }) => theme.text};
  padding: 1rem;
  transition: color 0.2s ease;

  &.active {
    color: ${({ theme }) => theme.highlight};
  }

  &:hover {
    color: ${({ theme }) => theme.highlight};
  }
`;

const ThemeToggle = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  color: ${({ theme }) => theme.text};
`;

const Span = styled.span`
    cursor: pointer;
    color: ${({ theme }) => theme.text};
`;

// --- Componente React que usa os "blocos de estilo" ---
export default function Navbar() {
    const { carrinho } = useContext(CarrinhoContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    return (
        <NavWrapper>
            <NavContent>
                <NavLinks>
                    <StyledNavLink to="/04-styled-components">Home</StyledNavLink>
                </NavLinks>
                <NavActions>
                    <ThemeToggle onClick={toggleTheme}>
                        {theme === 'light' ? '🌙' : '☀️'}
                    </ThemeToggle>
                    <Span>&#128722; {carrinho}</Span>
                </NavActions>
            </NavContent>
        </NavWrapper>
    );
}