
import React, { useReducer } from 'react';
import { CarritoContext, Producto } from './CarritoContext';

type Props = {
  children: React.ReactNode;
};

type State = Producto[];

type Action =
  | { type: '[CARRITO] Agregar compra'; payload: Producto }
  | { type: '[CARRITO] Aumentar compra'; payload: number }
  | { type: '[CARRITO] Disminuir compra'; payload: number }
  | { type: '[CARRITO] Eliminar compra'; payload: number }
  | { type: 'VACIAR_CARRITO';};

const initialState: State = [];

const comprasReducer = (state: State, action: Action): State => {
  switch (action.type) {
    case '[CARRITO] Agregar compra':
      // Si el producto ya existe, aumentamos cantidad
      const existente = state.find(p => p.id === action.payload.id);
      if (existente) {
        return state.map(p =>
            (p.id === action.payload.id && action.payload.cantidad && p.cantidad)
            ? { ...p, cantidad: p.cantidad + action.payload.cantidad }
            : p
        );
      }
      return [...state, action.payload];

    case '[CARRITO] Aumentar compra':
      return state.map(p =>
          (p.id === action.payload && p.cantidad)
          ? { ...p, cantidad: p.cantidad + 1 }
          : p
      );

    case '[CARRITO] Disminuir compra':
      return state.map(p =>
        p.id === action.payload && p.cantidad && p.cantidad > 1
          ? { ...p, cantidad: p.cantidad - 1 }
          : p
      );

    case '[CARRITO] Eliminar compra':
      return state.filter(p => p.id !== action.payload);
    case 'VACIAR_CARRITO':
      return  state.filter(p => p.id < 0)
      
 
    default:
      return state;
  }
};

export const CarritoProvider = ({ children }: Props) => {
  const [listaCompras, dispatch] = useReducer(comprasReducer, initialState);

  const agregarCompra = (producto: Producto) => {
    const nuevo = {...producto,cantidad: 1}
    dispatch({ type: '[CARRITO] Agregar compra', payload: nuevo });
  };

  const aumentarCantidad = (id: number) => {
    dispatch({ type: '[CARRITO] Aumentar compra', payload: id });
  };

  const disminuirCantidad = (id: number) => {
    dispatch({ type: '[CARRITO] Disminuir compra', payload: id });
  };

  const eliminarCompra = (id: number) => {
    dispatch({ type: '[CARRITO] Eliminar compra', payload: id });
  };
  const vaciarCarrito = () => dispatch({ type: 'VACIAR_CARRITO' });


  return (
    <CarritoContext.Provider
      value={{
        listaCompras,
        agregarCompra,
        aumentarCantidad,
        disminuirCantidad,
        eliminarCompra,
        vaciarCarrito,
      }}
    >
      {children}
    </CarritoContext.Provider>
  );
};