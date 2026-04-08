import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api"

export default function Orders() {
  const [orders, setOrders]   = useState([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    api.get("/orders/myorders")
      .then(res => { setOrders(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [])

  if (loading) return <p style={{ padding:40, textAlign:"center", color:"#888" }}>Loading orders...</p>

  if (orders.length === 0) return (
    <div style={{ textAlign:"center", padding:60 }}>
      <p style={{ fontSize:48, marginBottom:16 }}>📦</p>
      <p style={{ fontSize:18, color:"#666", marginBottom:20 }}>No orders yet</p>
      <button onClick={() => navigate("/")}
        style={{ padding:"10px 24px", background:"#000", color:"#fff", border:"none", borderRadius:8, fontSize:15, cursor:"pointer" }}>
        Start Shopping
      </button>
    </div>
  )

  return (
    <div style={{ padding:24, maxWidth:800, margin:"0 auto" }}>
      <h2 style={{ marginBottom:20, fontSize:22 }}>My Orders</h2>
      {orders.map(order => (
        <div key={order._id} style={{ background:"#fff", borderRadius:12, border:"1px solid #eee", padding:20, marginBottom:16 }}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <div>
              <p style={{ fontSize:13, color:"#888" }}>{new Date(order.createdAt).toLocaleDateString("en-IN", { day:"numeric", month:"long", year:"numeric" })}</p>
              <p style={{ fontSize:11, color:"#bbb", marginTop:2 }}>ID: {order.transactionId}</p>
            </div>
            <div style={{ textAlign:"right" }}>
              <span style={{ background:"#f0fff4", color:"#276749", fontSize:12, padding:"3px 10px", borderRadius:99, fontWeight:600 }}>
                {order.status.toUpperCase()}
              </span>
              <p style={{ fontWeight:700, fontSize:17, marginTop:4 }}>₹{order.total}</p>
            </div>
          </div>
          <div style={{ borderTop:"1px solid #f0f0f0", paddingTop:12 }}>
            {order.items.map((item, i) => (
              <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:13, marginBottom:4 }}>
                <span style={{ color:"#555" }}>{item.name} × {item.qty}</span>
                <span>₹{(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <p style={{ fontSize:12, color:"#888", marginTop:10 }}>📍 {order.address}, {order.city}</p>
        </div>
      ))}
    </div>
  )
}
