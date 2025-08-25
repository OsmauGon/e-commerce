
import { createContext } from "react";

export interface Producto {
  id: number;
  title: string;
  cantidad?: number;
  price: number;
}

interface CarritoContextType {
  listaCompras: Producto[];
  agregarCompra: (producto: Producto) => void;
  aumentarCantidad: (id: number) => void;
  disminuirCantidad: (id: number) => void;
  eliminarCompra: (id: number) => void;
  vaciarCarrito: () => void;
}

export const CarritoContext = createContext<CarritoContextType | undefined>(undefined);