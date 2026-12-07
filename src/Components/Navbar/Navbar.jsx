import { useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { FiSearch, FiHeart, FiShoppingBag, FiMenu, FiX } from "react-icons/fi"
import styles from "./Navbar.module.css"

function Navbar({ shop }) {
  const { t, toggleLang, cart, wishlist, user, setUser } = shop
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState("")
  const navigate = useNavigate()

  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0)

  function linkClass({ isActive }) {
    if (isActive) {
      return styles.link + " " + styles.active
    }
    return styles.link
  }

  function handleSearch(e) {
    e.preventDefault()
    navigate("/products?search=" + search)
    setOpen(false)
  }

  function logout() {
    setUser(null)
    setOpen(false)
    navigate("/")
  }

  return (
    <nav className={styles.navbar}>
      <div className={styles.inner}>
        <Link to="/" className={styles.logo}>
          <span className={styles.logoName}>RONAQ</span>
          <span className={styles.logoText}>BEAUTY & CARE</span>
        </Link>

        <div className={open ? styles.menu + " " + styles.menuOpen : styles.menu}>
          <div className={styles.links} onClick={() => setOpen(false)}>
            <NavLink to="/" end className={linkClass}>{t.home}</NavLink>
            <NavLink to="/products" className={linkClass}>{t.products}</NavLink>
            <NavLink to="/about" className={linkClass}>{t.about}</NavLink>
            <NavLink to="/contact" className={linkClass}>{t.contact}</NavLink>
          </div>

          <form className={styles.search} onSubmit={handleSearch}>
            <input
              className={styles.searchInput}
              type="text"
              placeholder={t.search}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className={styles.searchBtn} type="submit"><FiSearch /></button>
          </form>

          <div className={styles.account}>
            {user ? (
              <>
                <span>{t.hello} {user.name}</span>
                <button className={styles.textBtn} onClick={logout}>{t.logout}</button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)}>{t.login}</Link>
                <Link to="/register" onClick={() => setOpen(false)}>{t.register}</Link>
              </>
            )}
          </div>
        </div>

        <div className={styles.actions}>
          <button className={styles.langBtn} onClick={toggleLang}>{t.langButton}</button>
          <Link to="/wishlist" className={styles.iconLink}>
            <FiHeart />
            {wishlist.length > 0 && <span className={styles.badge}>{wishlist.length}</span>}
          </Link>
          <Link to="/cart" className={styles.iconLink}>
            <FiShoppingBag />
            {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
          </Link>
          <button className={styles.menuBtn} onClick={() => setOpen(!open)}>
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>
    </nav>
  )
}

export default Navbar