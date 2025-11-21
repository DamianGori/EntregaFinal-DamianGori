import NavBar from './assets/componentes/NavBar/navbar.jsx'
import getProductos from "./assets/componentes/data/productos.js"
import ItemListContainer from "./assets/componentes/ItemListContainer/ItemListContainer.jsx"
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ItemDetailContainer from "./assets/componentes/ItemDetailContainer/ItemDetailContainer.jsx"
import { CartProvider } from './context/CartContext.jsx'
import Cart from "./assets/componentes/Cart/cart.jsx"
import Checkout from './assets/componentes/checkout/checkout.jsx'
import './App.css'

function App() {

  return (
    <>
    <div className='web'>
      <BrowserRouter>
      <CartProvider>
        <NavBar/>

        <Routes>
          <Route path='/' element={<ItemListContainer bienvenida={"Bienvenidos"}/>}/>
          <Route path='/categorias/:category' element={<ItemListContainer/> }/>
          <Route path='/detail/:id' element={<ItemDetailContainer/>}/>
          <Route path="/checkout" element={<Checkout />}></Route>
          <Route path='/cart' element={<Cart/>}/>
      </Routes>
      </CartProvider>
      </BrowserRouter>
      </div>
    </>
  
  )
}

export default App
