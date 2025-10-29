import {useState, useEffect} from "react";
import NuevoTitulo from "../NuevoTitulo/NuevoTitulo.jsx"

const EjemploContador = () => {
    const [contador, setContador] = useState(1);
    const [toggle, setToggle] = useState(true);

    const aumentar = () => {
        if(contador < 10) {
            setContador(contador + 1)
        }
    }

    const alternar = () => {
        setToggle(!toggle)
    }

    useEffect(() => {
        console.log("1er useEffect")
    }, [contador])

        useEffect(() => {
        console.log("Otro useEffect")
    })



return (
    <div>
        <p>Contador= {contador}</p>
        <button onClick={aumentar}>Sumar</button>
        <p>Estado = {toggle.toString()}</p>
        <button onClick={alternar}>Alternar</button>

        {
            toggle && <NuevoTitulo />
        }
    </div>
)




}

export default EjemploContador