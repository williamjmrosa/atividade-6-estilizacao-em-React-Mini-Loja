import { Outlet } from "react-router";

import Navbar from "../components/Navbar";

export default function RotaRaiz() {
    return (
        <div>

            <main>
                <Outlet />
            </main>
            <div className="sticky bottom-0 w-full div-menu-raiz">
                <Navbar />
            </div>
            
        </div>
    );
}