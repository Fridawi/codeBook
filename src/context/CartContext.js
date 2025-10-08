import cartReducer from "../reducers/CartReducers";
import { createContext, useContext, useReducer } from "react";

const initialState = {
  cartList: [],
};

const CartContext = createContext(initialState);

function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (item) => dispatch({ type: "CART_ADD_ITEM", payload: item });

  const removeItem = (id) =>
    dispatch({ type: "CART_REMOVE_ITEM", payload: id });

  const clearItems = () => dispatch({ type: "CART_CLEAR_ITEMS" });

  const totalAmount = state.cartList.reduce(
    (acc, product) => acc + product.price,
    0
  );

  const value = {
    cartList: state.cartList,
    addItem,
    removeItem,
    clearItems,
    totalAmount,
    cartLength: state.cartList.length,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

function useCart() {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

export { CartProvider, useCart };
