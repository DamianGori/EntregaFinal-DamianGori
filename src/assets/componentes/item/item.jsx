import { Link } from "react-router-dom"

const Item = ({ productos }) => {

    return(
        <li className="item">
            <div>
                <img src={productos.img} alt="" />
            </div>
            <div>
                <p>{productos.nombre}</p>
                <Link>Más información</Link>
            </div>
        </li>
    )
}

export default Item