import { Link } from "react-router-dom"
import { products } from "../../data/products"
import styles from "./Cart.module.css"

function Cart({ shop }) {
  const { t, cart, changeQty, removeFromCart } = shop

  const items = cart.map((item) => {
    const product = products.find((p) => p.id === item.id)
    return { ...product, qty: item.qty }
  })

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0).toFixed(2)

  if (items.length === 0) {
    return (
      <section className="container">
        <h1 className="title">{t.cart}</h1>
        <p className="message">{t.cartEmpty}</p>
        <Link to="/products" className="btn">{t.continueShopping}</Link>
      </section>
    )
  }

  return (
    <section className="container">
      <h1 className="title">{t.cart}</h1>

      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.details}>
              <p className={styles.brand}>{item.brand}</p>
              <Link to={"/products/" + item.id} className={styles.name}>{item.name}</Link>
              <p>${item.price.toFixed(2)}</p>
            </div>

            <div className={styles.qty}>
              <button onClick={() => changeQty(item.id, -1)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => changeQty(item.id, 1)}>+</button>
            </div>

            <p className={styles.itemTotal}>${(item.price * item.qty).toFixed(2)}</p>
            <button className={styles.remove} onClick={() => removeFromCart(item.id)}>{t.remove}</button>
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <p className={styles.total}>{t.total}: ${total}</p>
        <Link to="/checkout" className="btn">{t.checkout}</Link>
      </div>
    </section>
  )
}

export default Cart