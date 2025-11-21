import ItemCount from "../ItemCount/ItemCount.jsx"
import { useContext } from "react";
import { cartContext } from "../../../context/CartContext.jsx";

const ItemDetail = ({product}) => {

    const { addProduct } = useContext(cartContext);

    const addToCart = (count) => {
        const newProduct = { ...product, quantity : count };
        addProduct(newProduct);
    }

    return (
        <div>
        <img src={product.img} alt="" />
        <p>{product.descripcion}</p>
        <h2>{product.nombre}</h2>
        <p>Stock disponible: {product.stock}</p>
        <ItemCount stock={product.stock} addToCart={addToCart}/>
        </div>
    )
}

export default ItemDetail