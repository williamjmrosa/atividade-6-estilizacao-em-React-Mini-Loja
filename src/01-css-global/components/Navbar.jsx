import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { ThemeContext } from "../../context/ThemeContext";

export default function Navbar() {
    const { carrinho } = useContext(CarrinhoContext);
    const { theme, toggleTheme } = useContext(ThemeContext); 

    return (
        <nav className="menu">
            <ul>
                <li>
                    <NavLink to="/01-css-global">Home</NavLink>
                </li>
                
                <li>
                    <button onClick={toggleTheme} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>
                        {theme === 'light' ? '🌙' : '☀️'}
                    </button>
                </li>
                <li>
                    &#128722; <span>{carrinho}</span>
                </li>
            </ul>
        </nav>
    );
}