import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { ThemeContext } from "../../context/ThemeContext";
import styles from './Navbar.module.css'; 

export default function Navbar() {
    const { carrinho } = useContext(CarrinhoContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const getNavLinkClass = ({ isActive }) => {
        return isActive ? `${styles.navLink} ${styles.active}` : styles.navLink;
    };

    return (
        <nav className={styles.menu}>
            <div className={styles.menuContent}>
                <ul>
                    <li><NavLink to="/02-css-modules" className={getNavLinkClass}>Home</NavLink></li>
                </ul>
                <ul className={styles.menuActions}>
                    <li>
                        <button onClick={toggleTheme} className={styles.themeToggle}>
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                    </li>
                    <li className={styles.cartBadge}>
                        &#128722; <span>{carrinho}</span>
                    </li>
                </ul>
            </div>
        </nav>
    );
}