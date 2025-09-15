import { Outlet } from "react-router";
import '../css/global.css'
import Navbar from "../01-css-global/components/Navbar";

export default function RotaCssGlobal() {
    return (
        <div className="css-global-scope">
            <Navbar />

            <main>
                <Outlet />
            </main>

        </div>
    );
}