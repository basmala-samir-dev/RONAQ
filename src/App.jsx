import { useState, useEffect } from "react"
import { Routes, Route, Navigate, useLocation } from "react-router-dom"
import { texts } from "./data/products"
import Navbar from "./Components/Navbar/Navbar"
import Footer from "./Components/Footer/Footer"
import Home from "./Components/Home/Home"
import Products from "./Components/Products/Products"
import ProductDetails from "./Components/ProductDetails/ProductDetails"
import About from "./Components/About/About"
import Contact from "./Components/Contact/Contact"
import Login from "./Components/Login/Login"
import Register from "./Components/Register/Register"
import Cart from "./Components/Cart/Cart"
import Wishlist from "./Components/Wishlist/Wishlist"
import Checkout from "./Components/Checkout/Checkout"

function load(key, fallback) {
  const saved = localStorage.getItem(key)
  if (saved) {
    return JSON.parse(saved)
  }
  return fallback
}

function App() {
  const [lang, setLang] = useState(load("ronaqLang", "en"))
  const [cart, setCart] = useState(load("ronaqCart", []))
  const [wishlist, setWishlist] = useState(load("ronaqWishlist", []))
  const [user, setUserState] = useState(load("ronaqUser", null))
  const [toast, setToast] = useState("")
  const { pathname } = useLocation()

  const t = texts[lang]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr"
    localStorage.setItem("ronaqLang", JSON.stringify(lang))
  }, [lang])

  useEffect(() => {
    localStorage.setItem("ronaqCart", JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem("ronaqWishlist", JSON.stringify(wishlist))
  }, [wishlist])

  function showToast(message) {
    setToast(message)
    setTimeout(() => setToast(""), 2000)
  }

  function toggleLang() {
    if (lang === "en") {
      setLang("ar")
    } else {
      setLang("en")
    }
  }

  function setUser(newUser) {
    setUserState(newUser)
    if (newUser) {
      localStorage.setItem("ronaqUser", JSON.stringify(newUser))
    } else {
      localStorage.removeItem("ronaqUser")
    }
  }

  function addToCart(id, qty = 1) {
    showToast(t.addedToCart)
    const found = cart.find((item) => item.id === id)
    if (found) {
      setCart(cart.map((item) => item.id === id ? { ...item, qty: item.qty + qty } : item))
    } else {
      setCart([...cart, { id: id, qty: qty }])
    }
  }

  function changeQty(id, amount) {
    const updated = cart.map((item) => item.id === id ? { ...item, qty: item.qty + amount } : item)
    setCart(updated.filter((item) => item.qty > 0))
  }

  function removeFromCart(id) {
    setCart(cart.filter((item) => item.id !== id))
  }

  function clearCart() {
    setCart([])
  }

  function toggleWishlist(id) {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((x) => x !== id))
      showToast(t.removedFromWishlist)
    } else {
      setWishlist([...wishlist, id])
      showToast(t.addedToWishlist)
    }
  }

  const shop = {
    lang, t, toggleLang, cart, wishlist, user, setUser,
    addToCart, changeQty, removeFromCart, clearCart, toggleWishlist
  }

  return (
    <>
      <Navbar shop={shop} />
      <main>
        <Routes>
          <Route path="/" element={<Home shop={shop} />} />
          <Route path="/products" element={<Products shop={shop} />} />
          <Route path="/products/:id" element={<ProductDetails shop={shop} />} />
          <Route path="/about" element={<About shop={shop} />} />
          <Route path="/contact" element={<Contact shop={shop} />} />
          <Route path="/login" element={<Login shop={shop} />} />
          <Route path="/register" element={<Register shop={shop} />} />
          <Route path="/cart" element={<Cart shop={shop} />} />
          <Route path="/wishlist" element={<Wishlist shop={shop} />} />
          <Route path="/checkout" element={<Checkout shop={shop} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>
      <Footer shop={shop} />
      {toast && <div className="toast">{toast}</div>}
    </>
  )
}

export default App