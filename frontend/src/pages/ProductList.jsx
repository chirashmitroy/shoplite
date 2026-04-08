import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import api from "../api"
import { useCart } from "../context/CartContext"

const CATEGORIES = ["All", "Electronics", "Sports", "Bags", "Fashion", "Kitchen"]

export default function ProductList() {
  const [products, setProducts] = useState([])
  const [loading, setLoading]   = useState(true)
  const [search, setSearch]     = useState("")
  const [category, setCategory] = useState("All")
  const [added, setAdded]       = useState(null)
  const { addToCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    setLoading(true)
    const params = {}
    if (search)            params.search   = search
    if (category !== "All") params.category = category
    api.get("/products", { params })
      .then(res => { setProducts(res.data); setLoading(false) })
      .catch(() => setLoading(false))
  }, [search, category])

  const handleAdd = (product) => {
    addToCart(product)
    setAdded(product._id)
    setTimeout(() => setAdded(null), 1200)
  }

  return (
    <div style={{ padding:24, maxWidth:1100, margin:"0 auto" }}>

      {/* Search + Filter */}
      <div style={{ display:"flex", gap:12, marginBottom:20, flexWrap:"wrap" }}>
        <input
          placeholder="Search products..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          style={{ flex:1, minWidth:200, padding:"9px 14px", border:"1px solid #ddd", borderRadius:8, fontSize:14 }}
        />
        <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
          {CATEGORIES.map(c => (
            <button key={c} onClick={() => setCategory(c)}
              style={{ padding:"8px 14px", borderRadius:8, border:"1px solid #ddd", fontSize:13, cursor:"pointer",
                background: category === c ? "#000" : "#fff",
                color:      category === c ? "#fff" : "#333"
              }}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <p style={{ textAlign:"center", padding:40, color:"#888" }}>Loading products...</p>
      ) : products.length === 0 ? (
        <p style={{ textAlign:"center", padding:40, color:"#888" }}>No products found.</p>
      ) : (
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(220px,1fr))", gap:20 }}>
          {products.map(p => (
            <div key={p._id} style={{ background:"#fff", borderRadius:12, border:"1px solid #eee", overflow:"hidden" }}>
              <img
                src={p.image || "https://via.placeholder.com/400x300?text=No+Image"}
                alt={p.name}
                onClick={() => navigate(`/product/${p._id}`)}
                style={{ width:"100%", height:160, objectFit:"cover", cursor:"pointer" }}
              />
              <div style={{ padding:14 }}>
                <p style={{ fontSize:11, color:"#888", marginBottom:4, textTransform:"uppercase", letterSpacing:0.5 }}>{p.category}</p>
                <p style={{ fontWeight:600, fontSize:14, marginBottom:4, cursor:"pointer" }} onClick={() => navigate(`/product/${p._id}`)}>{p.name}</p>
                <p style={{ fontSize:13, color:"#666", marginBottom:10 }}>Stock: {p.stock}</p>
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                  <span style={{ fontWeight:700, fontSize:16 }}>₹{p.price}</span>
                  <button
                    onClick={() => handleAdd(p)}
                    style={{ padding:"6px 14px", background: added===p._id ? "#38a169":"#000", color:"#fff", border:"none", borderRadius:7, fontSize:13, cursor:"pointer" }}>
                    {added === p._id ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
