import { Outlet } from "react-router";

import Navbar from "../components/Navbar";

export default function RotaRaiz() {
    return (
        <div>

            <main>
                <Outlet />
                <Navbar />
            </main>
        </div>
    );
}