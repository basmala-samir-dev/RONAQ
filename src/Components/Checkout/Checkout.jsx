import { useState } from "react"
import { Link, Navigate } from "react-router-dom"
import { products } from "../../data/products"
import styles from "./Checkout.module.css"

function Checkout({ shop }) {
  const { t, cart, user, clearCart } = shop
  const [name, setName] = useState(user ? user.name : "")
  const [phone, setPhone] = useState("")
  const [city, setCity] = useState("")
  const [address, setAddress] = useState("")
  const [done, setDone] = useState(false)

  if (done) {
    return (
      <section className={"container " + styles.done}>
        <h1 className="title">{t.orderDone}</h1>
        <p className="message">{t.orderDoneText}</p>
        <Link to="/products" className="btn">{t.continueShopping}</Link>
      </section>
    )
  }

  if (!user) {
    return <Navigate to="/login" />
  }

  const items = cart.map((item) => {
    const product = products.find((p) => p.id === item.id)
    return { ...product, qty: item.qty }
  })

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)

  if (items.length === 0) {
    return (
      <section className="container">
        <h1 className="title">{t.checkoutTitle}</h1>
        <p className="message">{t.cartEmpty}</p>
        <Link to="/products" className="btn">{t.continueShopping}</Link>
      </section>
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    clearCart()
    setDone(true)
  }

  return (
    <section className="container">
      <h1 className="title">{t.checkoutTitle}</h1>

      <div className={styles.wrapper}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <input className="field" placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} required />
          <input className="field" placeholder={t.phone} value={phone} onChange={(e) => setPhone(e.target.value)} required />
          <input className="field" placeholder={t.city} value={city} onChange={(e) => setCity(e.target.value)} required />
          <input className="field" placeholder={t.address} value={address} onChange={(e) => setAddress(e.target.value)} required />
          <p><strong>{t.payment}:</strong> {t.cashOnDelivery}</p>
          <button className="btn" type="submit">{t.placeOrder}</button>
        </form>

        <div className={styles.summary}>
          <h2>{t.summary}</h2>
          {items.map((item) => (
            <p key={item.id} className={styles.row}>
              <span>{item.name} x {item.qty}</span>
              <span>${(item.price * item.qty).toFixed(2)}</span>
            </p>
          ))}
          <p className={styles.total}>
            <span>{t.total}</span>
            <span>${total}</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Checkout