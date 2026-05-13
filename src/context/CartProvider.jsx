import { createContext, useReducer } from "react";
import { CartReducer, intialState } from "./CartReducer";

export const CartContext = createContext();


export const CartProvider = ({children}) => {
 const [state,dispatch] = useReducer(CartReducer,intialState);
  return (
    <CartContext.Provider value={{state,dispatch}}>
       {children}
    </CartContext.Provider>
  )
}

export default CartProvider
