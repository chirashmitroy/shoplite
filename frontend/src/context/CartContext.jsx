import { createContext, useContext, useReducer } from "react"

const CartContext = createContext()

function cartReducer(state, action) {
  switch (action.type) {
    case "ADD": {
      const exists = state.find(i => i._id === action.item._id)
      if (exists) return state.map(i => i._id === action.item._id ? { ...i, qty: i.qty + 1 } : i)
      return [...state, { ...action.item, qty: 1 }]
    }
    case "REMOVE": return state.filter(i => i._id !== action.id)
    case "INC":    return state.map(i => i._id === action.id ? { ...i, qty: i.qty + 1 } : i)
    case "DEC":    return state.map(i => i._id === action.id ? { ...i, qty: Math.max(1, i.qty - 1) } : i)
    case "CLEAR":  return []
    default:       return state
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])
  const addToCart      = (item) => dispatch({ type: "ADD", item })
  const removeFromCart = (id)   => dispatch({ type: "REMOVE", id })
  const incQty         = (id)   => dispatch({ type: "INC", id })
  const decQty         = (id)   => dispatch({ type: "DEC", id })
  const clearCart      = ()     => dispatch({ type: "CLEAR" })
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0)
  const count = cart.reduce((s, i) => s + i.qty, 0)
  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, incQty, decQty, clearCart, total, count }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() { return useContext(CartContext) }
