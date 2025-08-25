import '../estilos/carritoPage.css'
import { useState, useContext } from 'react'
import { CarritoContext, Producto } from '../Contextos/CarritoContext'
import { TablaCompras } from '../Componentes/TablaCompras'
import { Box,Typography, Button } from '@mui/material'
import { useNavigate } from 'react-router-dom'



export const CarritoPage = () => {
  const navigate = useNavigate()
  const carritoContext = useContext(CarritoContext)
  const [compraHecha,setCompraHecha] = useState<Producto[]>([])
  if(carritoContext){
    const {listaCompras} = carritoContext
  return (
      <>
      {
      (listaCompras.length > 0 || compraHecha.length > 0) ? <TablaCompras compraHecha={compraHecha} setCompraHecha={setCompraHecha}></TablaCompras>
                              : <Box
                                    sx={{
                                      backgroundImage: `url(/img/original.png)`,
                                      backgroundSize: 'contain',
                                      backgroundPosition: 'center',
                                      backgroundRepeat: 'no-repeat',
                                      backgroundColor: 'white',
                                      height: '350px',
                                      display: 'flex',
                                      flexDirection: 'column',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      color: 'white',
                                      textAlign: 'center',
                                      borderRadius: '20px'
                                    }}
                                  >
                                    <Typography variant="h5" gutterBottom sx={{ backgroundColor: 'rgba(25,118,210,0.5)', p: 2 ,borderRadius: '20px'}}>
                                      No hay productos seleccionados
                                    </Typography>
                                    <Button
                                      variant="contained"
                                      color="primary"
                                      size="large"
                                      onClick={() => navigate('/productos')}
                                      sx={{ mt: 3 }}
                                    >
                                      ¿Explorar productos?
                                    </Button>
                                </Box>
      }
      </>
  )


  }
  
}


      