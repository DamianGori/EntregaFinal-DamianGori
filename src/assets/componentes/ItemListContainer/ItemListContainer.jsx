
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Item from "../item/item.jsx"
import { Link } from "react-router-dom"
import 'bootstrap/dist/css/bootstrap.min.css';
import { Button, Card } from 'react-bootstrap';
import '../../../App.css'
import { collection, getDocs, query, where } from "firebase/firestore";
import db from "../../../db/db.js";


const ItemListContainer = ({ bienvenida }) => {

const [productos, setProductos] = useState([])
const { category } = useParams()
const productsRef = collection(db, "productos")

const getProducts = async() => {
  try{
    const dataDb = await getDocs(productsRef)
    const data = dataDb.docs.map((productDb) => {
      return { id: productDb.id, ...productDb.data()}

    })

    setProductos(data)
  }
  catch(error) {
    console.log(error)
  }
}

const getProductsByCategory = async() => {
  try {
    const q = query(productsRef, where("categoria", "==", category))
    const dataDb = await getDocs(q)
    const data = dataDb.docs.map((productDb) => {
      return { id: productDb.id, ...productDb.data()}

    })
  setProductos(data)
  }
  
  catch(error) {
    console.log(error)
  }

}

    useEffect(() =>{
      if(category) {
        getProductsByCategory()
      }
      else{
        getProducts()
      }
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