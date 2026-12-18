// Carrito de compras compartido por todas las vistas.
// Vive en el navegador (estado de React + localStorage); no pasa por la API en esta version.
import { createContext, useContext, useEffect, useState } from 'react';

const CarritoContext = createContext(null);
const CLAVE = 'novatech-carrito';

function leerGuardado() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || [];
  } catch {
    return [];
  }
}

export function CarritoProvider({ children }) {
  const [items, setItems] = useState(leerGuardado);

  useEffect(() => {
    try {
      localStorage.setItem(CLAVE, JSON.stringify(items));
    } catch {
      // Si el navegador no permite guardar, el carrito sigue funcionando en memoria
    }
  }, [items]);

  function agregar(producto) {
    setItems((actuales) => {
      const existente = actuales.find((item) => item.id === producto.id);
      if (existente) {
        return actuales.map((item) =>
          item.id === producto.id ? { ...item, cantidad: item.cantidad + 1 } : item
        );
      }
      return [...actuales, { id: producto.id, nombre: producto.nombre, precio: producto.precio, cantidad: 1 }];
    });
  }

  function vaciar() {
    setItems([]);
  }

  const cantidad = items.reduce((suma, item) => suma + item.cantidad, 0);
  const total = items.reduce((suma, item) => suma + item.precio * item.cantidad, 0);

  return (
    <CarritoContext.Provider value={{ items, cantidad, total, agregar, vaciar }}>
      {children}
    </CarritoContext.Provider>
  );
}

export function useCarrito() {
  return useContext(CarritoContext);
}
