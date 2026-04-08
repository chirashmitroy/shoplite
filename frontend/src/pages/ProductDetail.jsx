import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../api"
import { useCart } from "../context/CartContext"

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [added, setAdded]     = useState(false)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => { setProduct(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [id])

  const handleAdd = () => {
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  if (loading) return <p style={{ padding:40, textAlign:"center", color:"#888" }}>Loading...</p>
  if (!product) return <p style={{ padding:40, textAlign:"center", color:"#888" }}>Product not found.</p>

  return (
    <div style={{ padding:24, maxWidth:800, margin:"0 auto" }}>
      <button onClick={() => navigate(-1)}
        style={{ marginBottom:20, background:"none", border:"1px solid #ddd", borderRadius:7, padding:"6px 14px", cursor:"pointer", fontSize:13 }}>
        ← Back
      </button>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:32, alignItems:"start" }}>
        <img
          src={product.image || "https://via.placeholder.com/400x300?text=No+Image"}
          alt={product.name}
          style={{ width:"100%", borderRadius:12, border:"1px solid #eee" }}
        />
        <div>
          <p style={{ fontSize:11, color:"#888", textTransform:"uppercase", letterSpacing:0.5, marginBottom:6 }}>{product.category}</p>
          <h2 style={{ fontSize:22, fontWeight:700, marginBottom:10 }}>{product.name}</h2>
          <p style={{ color:"#555", fontSize:14, lineHeight:1.7, marginBottom:16 }}>{product.description}</p>
          <p style={{ fontSize:26, fontWeight:700, marginBottom:8 }}>₹{product.price}</p>
          <p style={{ fontSize:13, color: product.stock > 0 ? "#38a169" : "#e53e3e", marginBottom:20 }}>
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={handleAdd} disabled={product.stock === 0}
              style={{ flex:1, padding:"11px", background: added?"#38a169":"#000", color:"#fff", border:"none", borderRadius:8, fontSize:15, cursor:"pointer" }}>
              {added ? "✓ Added to Cart!" : "Add to Cart"}
            </button>
            <button onClick={() => navigate("/cart")}
              style={{ flex:1, padding:"11px", background:"#fff", color:"#000", border:"1px solid #ddd", borderRadius:8, fontSize:15, cursor:"pointer" }}>
              View Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
