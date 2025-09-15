import { Outlet } from "react-router";
import Navbar from "../03-tailwind/components/Navbar";
import '../css/tailwind.css'

export default function RotaTailwind() {
    // O fundo e a cor do texto são aplicados pelo dark mode do Tailwind no <html>
    // As classes bg-slate-100 dark:bg-slate-900 são aplicadas no container
    return (
        <div className="bg-slate-100 dark:bg-slate-900 min-h-screen font-sans">
            <Navbar />
            <main>
                <Outlet />
            </main>
        </div>
    );
}