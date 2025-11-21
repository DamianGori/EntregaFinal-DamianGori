import react from "react"
import { useState, useContext } from "react"
import {cartContext} from "../../../context/CartContext"
import { addDoc, collection } from "firebase/firestore"
import db from "../../../db/db.js"
import FormCheckout from "../FormCheckout/FormCheckout"

const Checkout = () => {

    const [dataForm, setDataForm] = useState({
        fullname: "",
        telefono: "",
        email: "",
    })

    const [orderId, setOrderId] = useState(null)

    const { cart } = useContext(cartContext)

    const handleChangeInput = (event) => {

        setDataForm({ ...dataForm, [event.target.name] : event.target.value})
    }

    const sendOrder = (event) => {
        event.preventDefault()
        
        const order = {
            buyer: { ...dataForm },
            products: [...cart],
        }
    
        uploadOrder(order)
    }

    const uploadOrder = async(order) => {
        try {
            const orderRef = collection(db, "orders")
            const response = await addDoc(orderRef, order);

            setOrderId(response.id)

        } catch(error) {
            console.log("Error al subir la orden")
        }
    }

    return(
        <div>
            {
                orderId ? (
                    <div>
                        <h2>Orden generada correctamente</h2>
                        <p>Id de su compra: {orderId}</p>
                    </div>
                ) : (
                <FormCheckout  dataForm={dataForm} handleChangeInput={handleChangeInput} sendOrder={sendOrder}/>
                )
            }
        </div>
    )

}

export default Checkout