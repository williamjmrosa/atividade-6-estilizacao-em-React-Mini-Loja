import { Outlet } from "react-router";
// Importa o Navbar específico da pasta de CSS Modules
import Navbar from "../02-css-modules/components/Navbar"; 
import styles from './Rota-02-css-modules.module.css';

export default function RotaCssModules() {
    return (
        // Aplicamos uma classe do nosso novo .module.css
        <div className={styles.containerModules}> 
            <Navbar />
            <main>
                <Outlet />
            </main>
        </div>
    );
}