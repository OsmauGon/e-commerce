import { useContext } from 'react'
import { CarritoContext, Producto } from '../Contextos/CarritoContext'
import { FacturaCompra } from './Factura'

type Props = {
  compraHecha: Producto[]
  setCompraHecha: React.Dispatch<React.SetStateAction<Producto[]>>
}
const acortadorDEnombres = (cadena: string) =>{
    const nuevo: string[]= cadena.split(" ")
    return `${nuevo[0]} ${nuevo[1]} ${nuevo[2]}...`
}
 export const TablaCompras = (compra: Props) => {
  const {compraHecha, setCompraHecha} = compra
  
  const carritoContext = useContext(CarritoContext)
  if(carritoContext){
    const {listaCompras,aumentarCantidad,disminuirCantidad,eliminarCompra,vaciarCarrito} = carritoContext
  const calcularTotal = () =>{
    return listaCompras.reduce((total,item) => total + item.price * (item.cantidad ? item.cantidad : 1), 0).toFixed(2)
    }

    const handleComprar = async () => {
      
      setCompraHecha(listaCompras); // Activa el modal o pantalla de resumen
      vaciarCarrito()
      
    };
  return (
    
      (compraHecha  && compraHecha.length > 0) ? <FacturaCompra nombreCliente={undefined} emailCliente={undefined} productos={compraHecha}/>
                              : <>
                                <table className="table">
                                    <thead>
                                      <tr>
                                        <th scope="col">Nombre</th>
                                        <th scope="col">Precio</th>
                                        <th scope="col">Cantidad</th>
                                        <th scope="col">Eliminar</th>
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {
                                        listaCompras.map(item => (
                                              <tr key={item.id} className='bg-white'>
                                                <td style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{acortadorDEnombres(item.title)}</td>
                                                <td>{item.price}</td>
                                                <td className='tabla-contador d-flex justify-center gap-1'>
                                                  <button className='btn btn-outline-primary' onClick={()=>{disminuirCantidad(item.id)}}>-</button>
                                                  <button className='btn btn-primary'>{item.cantidad}</button>
                                                  <button className='btn btn-outline-primary' onClick={()=>{aumentarCantidad(item.id)}}>+</button>
                                                  </td>
                                                <td>
                                                  <button type="button" className="btn btn-danger" onClick={()=>eliminarCompra(item.id)} title='Quitar compra'>X</button>
                                                </td>
                                              </tr>
                                        ))
                                      }
                                      <tr>
                                        <td></td>
                                        <th><b>TOTAL: </b></th>
                                        <td>${calcularTotal()}</td>
                                        <td></td>
                                      </tr>
                                    </tbody>
                                  </table>
                                  <div className="d-grid gap-2">
                                    <button className="btn btn-primary" onClick={handleComprar}>Realizar Compra</button>
                                  </div>
                                </>
                
  )
  }
}