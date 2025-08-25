
import { useContext, useEffect, useState} from 'react'
import { Tarjeta } from '../Componentes/Tarjeta';
import { ProductosContext } from '../Contextos/ProductosContext';
import { CarritoContext } from '../Contextos/CarritoContext';
import { PriceFilter } from '../Componentes/PriceFilter';

export const COmprasPage = () => {
  const productosContext = useContext(ProductosContext);
  const carritoContext = useContext(CarritoContext)
  //$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$
  const [numeroVista,setNumeroVista] = useState<Number>(0)
  //$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$$

  if (productosContext && carritoContext) {
  const { productos } = productosContext;
  const {agregarCompra,eliminarCompra} = carritoContext
  const [resetKey,setResetKey] = useState<number>(0)
  const [productosFiltrados, setProductosFiltrados] = useState(productos); // Inicialmente mostramos todos
  useEffect(()=>{
    setProductosFiltrados(productos)
  },[])
  const [precio,setPrecio] = useState<Number>(0);
  const [tipo,setTipo] = useState<String>("todos");
  useEffect(()=>{
    const aplicarFiltros222 = () =>{
      const filtradosPORtipo = (tipo === "todos") ? productos :  productos?.filter(p => p.category === tipo) 
      const filtradosPORprecio = (precio === 0) ? filtradosPORtipo : filtradosPORtipo?.filter(p=> p.price > precio)
      setProductosFiltrados(filtradosPORprecio)
    }
    aplicarFiltros222()
  },[precio,tipo])
  const aplicarVista = (e: any) =>{
    setNumeroVista(Number(e.target.value))
  };



  const handleAgregar = (compra: any) =>{
    agregarCompra(compra)
  }
  const handleEliminar = (id: any) =>{
    eliminarCompra(id)
  }
  const limpiarFiltros = ()=>{
      const select = document.getElementById("selectFiltros") as HTMLInputElement
      select.innerHTML = "todos"
      setResetKey((prev) => prev + 1)
      //$$$$$$$$$$$$$$$$$$$$$$$$$$
      setProductosFiltrados(productos)
    }
    return (
      <>
      <hr />
      <div className="contenedorDEopsiones" key={resetKey}>
        <div className="filtros">
          <label htmlFor="">Ver como</label>
          <select onChange={(e)=>{aplicarVista(e)}}>
            <option value="0">Lista</option>
            <option value="1">Cuadros</option>
            <option value="2">Tarjetas</option>
            </select>
        </div>
        <div className="filtros">
          <label htmlFor="">Filtrar por</label>
          <select id='selectFiltros'  onChange={(e) => {setTipo(e.target.value)}}>
            <option value="todos">Todos</option>
            <option value="men's clothing">Ropa de hombre</option>
            <option value="jewelery">Joyería</option>
            <option value="electronics">Electrónica</option>
            <option value="women's clothing">Ropa de mujer</option>
          </select>


        </div>
        <PriceFilter min={0} max={500} onChange={(price) => { setPrecio(price); }}/>
        <button className='btn btn-outline-primary' onClick={limpiarFiltros} title='Limpiar Filtros'>🔄️</button>
      </div>
      <section className={`contenedorDEtarjetas contenedorDEtarjetas${numeroVista}`}>
        { (productosFiltrados && productosFiltrados.length > 0) ?productosFiltrados?.map(producto => (
                                            <Tarjeta
                                              key={producto.id}
                                              imagen={producto.image}
                                              titulo={producto.title}
                                              descripcion={producto.description}
                                              precio={producto.price}
                                              handleAgregar={()=>{handleAgregar(producto)}}
                                              handleEliminar={()=>{handleEliminar(producto.id)}}
                                              />
                                            ))
                                          :productos?.map(producto => (
                                          <Tarjeta
                                            key={producto.id}
                                            imagen={producto.image}
                                            titulo={producto.title}
                                            descripcion={producto.description}
                                            precio={producto.price}
                                            handleAgregar={()=>{handleAgregar(producto)}}
                                            handleEliminar={()=>{handleEliminar(producto.id)}}
                                            />
                                          ))
          }
      </section>
    </>
    )
  }
  else {
    return (
      <div>Error</div>
    )
  }
}