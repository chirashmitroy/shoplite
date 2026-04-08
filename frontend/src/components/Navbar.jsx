import { Link, useNavigate } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import { useCart } from "../context/CartContext"

const s = {
  nav: { background:"#fff", borderBottom:"1px solid #e8e8e8", padding:"0 24px", height:56, display:"flex", alignItems:"center", justifyContent:"space-between", position:"sticky", top:0, zIndex:100 },
  brand: { fontWeight:700, fontSize:18, color:"#000" },
  links: { display:"flex", alignItems:"center", gap:20 },
  link: { fontSize:14, color:"#444" },
  badge: { background:"#e53e3e", color:"#fff", borderRadius:99, fontSize:11, padding:"1px 6px", marginLeft:4 },
  btn: { fontSize:13, padding:"6px 14px", borderRadius:7, border:"1px solid #ddd", background:"none", cursor:"pointer", color:"#333" },
  btnDark: { fontSize:13, padding:"6px 14px", borderRadius:7, border:"none", background:"#000", color:"#fff", cursor:"pointer" },
  user: { fontSize:13, color:"#555" }
}

export default function Navbar() {
  const { user, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => { logout(); navigate("/") }

  return (
    <nav style={s.nav}>
      <Link to="/" style={s.brand}>🛍 ShopLite</Link>
      <div style={s.links}>
        <Link to="/" style={s.link}>Products</Link>
        <Link to="/cart" style={s.link}>
          Cart {count > 0 && <span style={s.badge}>{count}</span>}
        </Link>
        {user ? (
          <>
            <Link to="/orders" style={s.link}>My Orders</Link>
            <span style={s.user}>Hi, {user.name.split(" ")[0]}</span>
            <button style={s.btn} onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <Link to="/login"><button style={s.btn}>Login</button></Link>
            <Link to="/register"><button style={s.btnDark}>Register</button></Link>
          </>
        )}
      </div>
    </nav>
  )
}
