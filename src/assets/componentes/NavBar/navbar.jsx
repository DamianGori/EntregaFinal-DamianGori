import logo from "../../../../imagenes/tejidos-punilla-blanco.png"
import CarritoWidget from "../CarritoWidget/CarritoWidget.jsx"
import {Link} from "react-router-dom"
import "./navbar.css"


const NavBar = () => {

    return (
        <>
        <nav className="mi-navbar">

            <ul className="categorias">
                <li>
                    <Link to="/">
                        <img src={logo} className="logo" alt="" />
                    </Link>
                </li>
                <li>
                    <Link to="/categorias/bufandas">Bufandas</Link>
                </li>
                <li>
                    <Link to="/categorias/guantes">Guantes</Link>
                </li>
                <li>
                    <Link to="/categorias/sweters">Sweters</Link>
                </li>
            </ul>
            <CarritoWidget />
        </nav>
        </>
    )
}

export default NavBar

