import CarritoIcono from "../../../../imagenes/carrito.png"
import "./CarritoWidget.css"

const CarritoWidget = () => {
     return (
            <>
        <div className="carrito">
            <img src={CarritoIcono} alt="" className="icono_carrito" />
            <p className="numero_carrito">1</p>
        </div>
            </>
        )
}

export default CarritoWidget