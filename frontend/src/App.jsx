import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
import { AuthProvider, useAuth } from "./context/AuthContext"
import { CartProvider } from "./context/CartContext"
import Navbar       from "./components/Navbar"
import ProductList  from "./pages/ProductList"
import ProductDetail from "./pages/ProductDetail"
import Cart         from "./pages/Cart"
import Checkout     from "./pages/Checkout"
import Login        from "./pages/Login"
import Register     from "./pages/Register"
import Orders       from "./pages/Orders"

function PrivateRoute({ children }) {
  const { user } = useAuth()
  return user ? children : <Navigate to="/login" />
}

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/"            element={<ProductList />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/login"       element={<Login />} />
            <Route path="/register"    element={<Register />} />
            <Route path="/cart"        element={<Cart />} />
            <Route path="/checkout"    element={<PrivateRoute><Checkout /></PrivateRoute>} />
            <Route path="/orders"      element={<PrivateRoute><Orders /></PrivateRoute>} />
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
