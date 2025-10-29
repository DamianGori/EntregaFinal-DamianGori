import { useEffect } from "react"

const NuevoTitulo = () => {

    useEffect(() => {
        const mostrarAnchoVentana = () => {
            console.log("Ancho:", window.innerWidth)
        }
        window.addEventListener("resize", mostrarAnchoVentana)

       return () => {
        window.removeEventListener("resize", mostrarAnchoVentana)
       }
    }, [])


    return(
        <h2>nuevo titulo</h2>
    )
}

export default NuevoTitulo