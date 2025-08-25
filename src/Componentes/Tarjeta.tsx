import { useContext} from 'react'
//import '../estilos/card.css'
import '../estilos/masEstilos.css'
import { CarritoContext } from '../Contextos/CarritoContext';

type Props = {
    precio: Number;
    imagen: string;
    titulo: string;
    descripcion: String;
    handleAgregar: ()=> void;
    handleEliminar: ()=> void;
}

export const Tarjeta = ({
    precio, 
    imagen, 
    titulo, 
    descripcion,
    handleAgregar, 
    handleEliminar}: Props) => {




    const carritoContext = useContext(CarritoContext)
    if(carritoContext){

    const {listaCompras} = carritoContext
    const clickAgregar = ()=>{
        handleAgregar()
    }
    const clickQuitar = ()=>{
        handleEliminar()
    }
    return (
    <div className="flip-card">
        
    <div className='tarjeta '>
            <img src={imagen} alt={titulo} className='tarjeta-imagen'/>
        
        <div className="tarjeta-contenido">
            <h3 className="tarjeta-titulo">{titulo}</h3>
            <p className="tarjeta-descripcion">{descripcion}</p>
            <p className="tarjeta-precio">{"$" + precio}</p>
            { listaCompras?.some(ele => ele.title == titulo)
                ? <button type="button" onClick={clickQuitar} className='btn btn-danger'>Quitar del Carrito</button>
                : <button type="button" onClick={clickAgregar} className='btn btn-primary'>Agregar al Carrito</button>
            }
        </div>
    </div>
    </div>
  )
    }
 
}