import { useState, useEffect } from "react";
import Cards from "./components/Cards";
import SkeletonCard from "./components/SkeletonCard";
import gridStyles from './components/Cards.module.css'; 

export default function HomeModule() {
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCarregando(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className={gridStyles.container}>
            <p>Bem-vindo à nossa mini loja (CSS Modules)</p>

            {carregando ? (
                <div className={gridStyles.cardsGrid}> 
                    {Array.from({ length: 6 }).map((_, index) => (
                        <SkeletonCard key={index} />
                    ))}
                </div>
            ) : (
                <Cards />
            )}
        </div>
    );
}