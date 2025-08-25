
import React, { useEffect, useState } from 'react'
import { ProductosContext } from './ProductosContext'

type Props = {
    children: React.ReactNode
}
interface Rating {
  rate: Number;
  count: Number;
}
interface Producto {
  id: Number;
  title: string;
  price: Number;
  description: string;
  category: string;
  image: string;
  rating: Rating
}

  

export const ProductosProvider = ({children}: Props) => {
  const [productos,setProductos] = useState<Producto[]>([])
  const fetchProductos = async()=>{
    const response = await fetch('https://fakestoreapi.com/products')
    const data = await response.json()
    setProductos(data)
  }
  useEffect(()=>{
    fetchProductos()
  },[])

  return (
    <ProductosContext.Provider value={{productos}}>
      {children}
    </ProductosContext.Provider>

  )
}