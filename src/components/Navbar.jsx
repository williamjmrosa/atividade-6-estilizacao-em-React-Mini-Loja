import { NavLink } from "react-router-dom"

export default function Navbar(){

    return(
        <nav className="menu-raiz m-5">
            <ul className="flex flex-row justify-between">
                <li>
                    <NavLink to="/01-css-global">CSS Global</NavLink>
                </li>
                <li>
                    <NavLink to="/02-css-modules">CSS Modules</NavLink>
                </li>
                <li>
                    <NavLink to="/03-tailwind">Tailwind</NavLink>
                </li>
                <li>
                    <NavLink to="/04-styled-components">Styled Components</NavLink>
                </li>
            </ul>
        </nav>
    )
}