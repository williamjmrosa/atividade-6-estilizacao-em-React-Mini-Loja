import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { CarrinhoContext } from "../../context/CarrinhoContext";
import { ThemeContext } from "../../context/ThemeContext";

export default function Navbar() {
    const { carrinho } = useContext(CarrinhoContext);
    const { theme, toggleTheme } = useContext(ThemeContext);

    const navLinkClasses = "px-3 py-2 rounded-md text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700";
    const activeNavLinkClasses = "bg-slate-200 dark:bg-slate-700";

    return (
        <nav className="bg-white dark:bg-slate-800 shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <NavLink 
                            to="/03-tailwind" 
                            className={({ isActive }) => isActive ? `${navLinkClasses} ${activeNavLinkClasses}` : navLinkClasses}
                        >
                            Home
                        </NavLink>
                    </div>
                    <div className="flex items-center space-x-4">
                        <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-2xl">
                            {theme === 'light' ? '🌙' : '☀️'}
                        </button>
                        <div className="text-slate-700 dark:text-slate-200 flex items-center space-x-1">
                            <span className="text-2xl">&#128722;</span>
                            <span className="font-semibold">{carrinho}</span>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}