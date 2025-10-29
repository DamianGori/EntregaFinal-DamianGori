

const ItemDetail = ({product}) => {

    return (
        <div>
        <img src={product.img} alt="" />
        <p>{product.descripcion}</p>
        <h2>{product.nombre}</h2>
        <p>Stock disponible: {product.stock}</p>
        </div>
    )
}

export default ItemDetail