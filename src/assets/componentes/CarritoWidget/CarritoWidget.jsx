import CarritoIcono from "../../../../imagenes/carrito.png"
import { useContext } from "react"
import { cartContext } from "../../../context/CartContext"
import { Link } from "react-router-dom"
import "./CarritoWidget.css"

const CarritoWidget = () => {

    const { totalQuantity } = useContext(cartContext)


     return (
            <>
            <Link to={"/cart"} className="carrito">
                <img src={CarritoIcono} alt="" className="icono_carrito" />
                <p className="numero_carrito">{totalQuantity()}</p>
            </Link>
            </>
        )
}

export default CarritoWidget