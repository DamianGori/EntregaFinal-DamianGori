import db from "../../../db/db.js";
import { collection, addDoc } from "firebase/firestore";

const productos = [
    {
        id: 1,
        nombre: "bufanda multicolor",
        descripcion: "Bufanda de 3 colores diferentes. Consulte por mezclas de colores disponibles",
        stock: 5,
        img: "/image/bufanda01.jpg",
        categoria: "bufandas"
    },
        {
        id: 2,
        nombre: "bufanda roja",
        descripcion: "Bufanda de lana roja para mujer. Producto tejido a mano de forma artesanal",
        stock: 5,
        img: "/image/bufanda02.jpg",
        categoria: "bufandas"
    },
            {
        id: 3,
        nombre: "bufanda negra",
        descripcion: "Bufanda de lana negra para hombre. Producto tejido a mano de forma artesanal",
        stock: 5,
        img: "/image/bufanda03.jpg",
        categoria: "bufandas"
    },


        {
        id: 4,
        nombre: "Guantes negros",
        descripcion: "Guantes negros con patrón clasico dibujado en blanco. Consulte por los diferentes modelos disponibles",
        stock: 3,
        img: "/image/guantes01.jpg",
        categoria: "guantes"
    },

            {
        id: 5,
        nombre: "Guantes azules",
        descripcion: "Guantes azules con bordado celeste. Consulte por los diferentes modelos disponibles",
        stock: 3,
        img: "/image/guantes02.jpg",
        categoria: "guantes"
    },

                {
        id: 6,
        nombre: "Guantes rosa",
        descripcion: "Guantes rosa para mujer. Consulte por los diferentes modelos disponibles",
        stock: 3,
        img: "/image/guantes03.jpg",
        categoria: "guantes"
    },

    {
        id: 7,
        nombre: "Sweter color pastel",
        descripcion: "Sweter de lana color crema. Talles sujetos a disponibilidad",
        stock: 3,
        img: "/image/sweter01.jpeg",
        categoria: "sweters"
    },
        
    {
        id: 8,
        nombre: "Sweter amarillo",
        descripcion: "Sweter para mujer color amarillo. Talles sujetos a disponibilidad",
        stock: 4,
        img: "/image/sweter02.jpg",
        categoria: "sweters"
    },

        {
        id: 9,
        nombre: "Sweter rojo bordó",
        descripcion: "Sweter para mujer color rojo bordó. Talles sujetos a disponibilidad",
        stock: 7,
        img: "/image/sweter03.jpg",
        categoria: "sweters"
    }

]


const seedProducts = async() => {
    try{
        const productsRef = collection(db, "productos");
        productos.map( async({id, ...dataProduct}) => {
            await addDoc(productsRef, dataProduct);
        })
        console.log("productos subidos correctamente")
    }
    catch(error) {
        console.log(error)
    }
}

seedProducts();