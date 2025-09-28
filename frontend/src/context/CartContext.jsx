import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext();

const initialState = { items: {} };

function reducer(state, action) {
  switch(action.type) {
    case 'ADD': {
      const { product } = action.payload;
      const existing = state.items[product.id] || { product, qty: 0 };
      const updated = { ...state.items, [product.id]: { ...existing, qty: existing.qty + 1 } };
      return { ...state, items: updated };
    }
    case 'SET_QTY': {
      const { id, qty } = action.payload;
      const newItems = { ...state.items };
      if (qty <= 0) delete newItems[id];
      else newItems[id] = { ...newItems[id], qty };
      return { ...state, items: newItems };
    }
    case 'CLEAR':
      return initialState;
    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const addToCart = (product) => dispatch({ type: 'ADD', payload: { product } });
  const setQty = (id, qty) => dispatch({ type: 'SET_QTY', payload: { id, qty } });
  const clear = () => dispatch({ type: 'CLEAR' });

  const itemsArray = Object.values(state.items);
  const total = itemsArray.reduce((s, it) => s + it.product.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ items: state.items, addToCart, setQty, clear, itemsArray, total }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
