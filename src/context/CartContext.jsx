import { createContext, useContext, useState } from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState({}); 

  const addItem = (dishId) => {
    setCart((prev) => ({
      ...prev,
      [dishId]: (prev[dishId] || 0) + 1,
    }));
  };

  const removeItem = (dishId) => {
    setCart((prev) => {
      if (!prev[dishId]) return prev;

      const updated = { ...prev };
      if (updated[dishId] === 1) {
        delete updated[dishId];
      } else {
        updated[dishId] -= 1;
      }
      return updated;
    });
  };

  const totalCount = Object.values(cart).reduce(
    (sum, qty) => sum + qty,
    0
  );

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, totalCount }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
