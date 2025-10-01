import logo from "../../../../imagenes/tejidos-punilla-blanco.png"
import CarritoWidget from "../CarritoWidget/CarritoWidget.jsx"

import "./navbar.css"


const NavBar = () => {

    return (
        <>
        <nav className="mi-navbar">
            <img src={logo} className="logo" alt="" />
            <ul className="categorias">
                <li>Ponchos</li>
                <li>Guantes</li>
                <li>Amigurumis</li>
            </ul>
            <CarritoWidget />
        </nav>
        </>
    )
}

export default NavBar