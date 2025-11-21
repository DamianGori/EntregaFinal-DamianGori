import React from "react";
import { useContext } from "react";
import { cartContext } from "../../../context/CartContext";
import { Link } from "react-router-dom"


const Cart = () => {

    const { cart, deleteProductById, deleteCart } = useContext(cartContext);

    if(cart.length === 0){
        return(
            <div>
                <h2>No agregaste productos al carrito :'v</h2>
                <Link to="/">Volver al inicio</Link>
            </div>
        )
    }

    return(
        <div>
            {
                cart.map((productCart)=>(
                    <div key={productCart.id}>
                        <img src={productCart.img} alt="" />
                        <p>{productCart.nombre}</p>
                        <p>Cantidad: {productCart.quantity}</p>
                        <Link to="/checkout">Continuar mi compra</Link>
                        <button onClick={() => deleteProductById(productCart.id)}>Eliminar</button>
                    </div>
                    
                ))
                
                
            }

            <button onClick={deleteCart}>Vaciar carrito</button>
        </div>
        
    )
}

export default Cart