import NavBar from './assets/componentes/NavBar/navbar.jsx'
import ItemListContainer from "./assets/componentes/ItemListContainer/ItemListContainer.jsx"

import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import foto from "./assets/Simeone 2.jpeg"

function App() {
  const [count, setCount] = useState(0)


  const user = "Jorge Pérez"
  return (
    <>
    <div className='web'>
      <NavBar/>
      <ItemListContainer bienvenida={"Bienvenido al sitio"} />
      </div>
    </>
  )
}

export default App
