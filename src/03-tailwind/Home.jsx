import { useState, useEffect } from "react";
import Cards from "./components/Cards";

export default function HomeTailwind() {
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCarregando(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <p className="text-center text-slate-600 dark:text-slate-300 mb-8">Bem-vindo à nossa mini loja (Tailwind CSS)</p>
            <Cards isLoading={carregando} />
        </div>
    );
}