import react from "react"


const FormCheckout = ({dataForm, handleChangeInput, sendOrder}) => {


    return(
        <div>
            <form onSubmit={sendOrder}>
                <input type="text" name="fullname" value={dataForm.fullname} placeholder="Nombre completo" onChange={handleChangeInput}/>
                <input type="number" name="telefono" value={dataForm.telefono} placeholder="Teléfono" onChange={handleChangeInput}/>
                <input type="email" name="email" value={dataForm.email} placeholder="Correo electrónico" onChange={handleChangeInput}/>
                <button type="submit">Realizar compra</button>
            </form>
        </div>
    )
}

export default FormCheckout