import { createContext, useState, useEffect } from "react";

const cartContext = createContext();

const CartProvider = ({children}) => {
    const cartLocalStorage = JSON.parse(localStorage.getItem("cart-ecommerce"))
    const [cart, setCart] = useState(cartLocalStorage ? cartLocalStorage: []);

    useEffect(()=> {
        localStorage.setItem("cart-ecommerce", JSON.stringify(cart))
    }, [cart])

    const addProduct = (newProduct) => {
        const indexProduct = cart.findIndex((productCart) => productCart.id === newProduct.id)

        if(indexProduct === -1) {
            setCart([...cart, newProduct])
        } else {
            const newCart = [...cart]
            newCart[indexProduct].quantity = newCart[indexProduct].quantity + newProduct.quantity
            setCart(newCart)
        }
    }

    const totalQuantity = () => {
        const quantity = cart.reduce((total, productCart) => total + productCart.quantity, 0 );
        return quantity;
    }
    
    const deleteProductById = (productId) => {
        const productsFiltered = cart.filter((productCart) => productCart.id !== productId );
        setCart(productsFiltered);
    }
    const deleteCart = () => {
        setCart([]);
    }

    return(
        <cartContext.Provider value={{ cart, addProduct, totalQuantity, deleteProductById, deleteCart }}>
            {children}
        </cartContext.Provider>
    )
 }


export {cartContext, CartProvider};
