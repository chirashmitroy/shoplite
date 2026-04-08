import { useNavigate } from "react-router-dom"
import { useCart } from "../context/CartContext"

export default function Cart() {
  const { cart, removeFromCart, incQty, decQty, total } = useCart()
  const navigate = useNavigate()

  if (cart.length === 0) return (
    <div style={{ textAlign:"center", padding:60 }}>
      <p style={{ fontSize:48, marginBottom:16 }}>🛒</p>
      <p style={{ fontSize:18, color:"#666", marginBottom:20 }}>Your cart is empty</p>
      <button onClick={() => navigate("/")}
        style={{ padding:"10px 24px", background:"#000", color:"#fff", border:"none", borderRadius:8, fontSize:15, cursor:"pointer" }}>
        Browse Products
      </button>
    </div>
  )

  return (
    <div style={{ padding:24, maxWidth:700, margin:"0 auto" }}>
      <h2 style={{ marginBottom:20, fontSize:22 }}>Your Cart</h2>

      {cart.map(item => (
        <div key={item._id} style={{ display:"flex", gap:16, padding:"16px 0", borderBottom:"1px solid #eee", alignItems:"center" }}>
          <img src={item.image || "https://via.placeholder.com/80"} alt={item.name}
            style={{ width:72, height:72, objectFit:"cover", borderRadius:8, border:"1px solid #eee" }} />
          <div style={{ flex:1 }}>
            <p style={{ fontWeight:600, marginBottom:4 }}>{item.name}</p>
            <p style={{ fontSize:13, color:"#888", marginBottom:8 }}>₹{item.price} each</p>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <button onClick={() => decQty(item._id)}
                style={{ width:28, height:28, borderRadius:6, border:"1px solid #ddd", background:"#fff", cursor:"pointer", fontSize:16 }}>−</button>
              <span style={{ fontSize:15, minWidth:24, textAlign:"center" }}>{item.qty}</span>
              <button onClick={() => incQty(item._id)}
                style={{ width:28, height:28, borderRadius:6, border:"1px solid #ddd", background:"#fff", cursor:"pointer", fontSize:16 }}>+</button>
              <button onClick={() => removeFromCart(item._id)}
                style={{ marginLeft:8, fontSize:13, color:"#e53e3e", background:"none", border:"none", cursor:"pointer" }}>Remove</button>
            </div>
          </div>
          <p style={{ fontWeight:700, fontSize:16 }}>₹{(item.price * item.qty).toFixed(2)}</p>
        </div>
      ))}

      <div style={{ marginTop:24, background:"#f9f9f9", borderRadius:10, padding:20 }}>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, color:"#666", marginBottom:8 }}>
          <span>Subtotal</span><span>₹{total.toFixed(2)}</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:14, color:"#666", marginBottom:8 }}>
          <span>Tax (5%)</span><span>₹{(total * 0.05).toFixed(2)}</span>
        </div>
        <div style={{ display:"flex", justifyContent:"space-between", fontSize:18, fontWeight:700, borderTop:"1px solid #eee", paddingTop:12, marginTop:4 }}>
          <span>Total</span><span>₹{(total * 1.05).toFixed(2)}</span>
        </div>
        <button onClick={() => navigate("/checkout")}
          style={{ width:"100%", marginTop:16, padding:"12px", background:"#000", color:"#fff", border:"none", borderRadius:8, fontSize:16, cursor:"pointer" }}>
          Proceed to Checkout
        </button>
      </div>
    </div>
  )
}
