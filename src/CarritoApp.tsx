import { useContext } from 'react'
import './estilos/principal.css'
import {Routes, Route, Navigate} from 'react-router-dom'
import { Navbar2 } from './Componentes/Navbar2'
import { COmprasPage } from './Pages/COmprasPage'
import { CarritoPage } from './Pages/CarritoPage'
import { ProductosProvider} from './Contextos/ProductosProvider'
import {CarritoProvider} from './Contextos/CarritoProvider'
import {HomePage} from './Pages/HomePage'
import {Footer} from './Componentes/Footer'
import { ThemeContext } from './Contextos/ThemeContext'


export const CarritoApp = () => {
  const themeContext = useContext(ThemeContext)
  if(themeContext){
    const {darkmode} = themeContext
  return (
      <div className={darkmode? "page-container darkmodeactivate" : "page-container"}>
        <ProductosProvider>
          
        <CarritoProvider>
          <h1 className={darkmode ? "darkmodeactivate" : "" }><img src="/img/original-no-fondo.png" />TiendaShop<img src="/img/original-no-fondo.png"  /></h1>
          <Navbar2></Navbar2>
          <div className={darkmode ? "container darkmodeactivate" : "container" }>
              <Routes>
              <Route path='/' element={<HomePage />}></Route>
              <Route path='/productos' element={<COmprasPage></COmprasPage>}></Route>
              <Route path='/compras' element={<CarritoPage></CarritoPage>}></Route>
              <Route path='/*' element={<Navigate to='/'/>}></Route>
              </Routes>
          </div>
        </CarritoProvider>
        <Footer></Footer>
      </ProductosProvider>
      </div>
  )
}
}

