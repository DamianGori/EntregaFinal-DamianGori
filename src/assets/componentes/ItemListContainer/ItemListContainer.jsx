import getProductos from "../data/productos.js"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Item from "../item/item.jsx"
import { Link } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Card } from 'react-bootstrap';
import '../../../App.css'


const ItemListContainer = ({ bienvenida }) => {

const [productos, setProductos] = useState([])
const { category } = useParams()

useEffect(() => {

  getProductos()
  .then((data) => {
    if(category) {
      const productsFilter = data.filter((product) => product.categoria === category)
      setProductos(productsFilter)

    } else {
      setProductos(data)
    }
    
  })
}, [category])

  return(
    <>
    
    <h2>{bienvenida}</h2>
    {
      productos.map((product) => (
        <Card className="my-card">
        <div className="display">
          <div key={product.id}>
            <h2>{product.nombre}</h2>
            <img src={product.img} className="card-img-top"/>
            <Link to={"/detail/"+product.id}>Más información</Link>
          </div>
        </div>
        </Card>
      ))
    }
    </>
   
  )

}

export default ItemListContainer