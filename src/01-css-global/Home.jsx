import Cards from "./components/Cards";
import SkeletonCard from "./components/SkeletonCard";
import { useState, useEffect } from "react";

export default function Home() {
    const [carregando, setCarregando] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setCarregando(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    return (
        <div>
            <p>Bem-vindo à nossa mini loja</p>

            {carregando ? (
                <div className="cards">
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