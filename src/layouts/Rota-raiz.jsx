import { Outlet } from "react-router";

import Navbar from "../components/Navbar";

export default function RotaRaiz() {
    return (
        <div className="container mx-auto">
            <Navbar />

            <main>
                <Outlet />
            </main>
        </div>
    );
}