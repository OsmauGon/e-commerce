import { createContext } from "react";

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

export type ProductosContextType = {
  productos: Producto[] | undefined
  //setProductos: React.Dispatch<React.SetStateAction<Producto[]>>
}

export const ProductosContext = createContext<ProductosContextType | undefined>(undefined)