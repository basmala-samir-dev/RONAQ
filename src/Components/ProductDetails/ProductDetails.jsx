import { useState } from "react"
import { useParams, Link } from "react-router-dom"
import { products, getImage } from "../../data/products"
import styles from "./ProductDetails.module.css"

function ProductDetails({ shop }) {
  const { t, lang, addToCart, wishlist, toggleWishlist } = shop
  const { id } = useParams()
  const [qty, setQty] = useState(1)

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return (
      <section className="container">
        <p className="message">{t.notFound}</p>
        <Link to="/products" className="btnLight">{t.back}</Link>
      </section>
    )
  }

  const liked = wishlist.includes(product.id)
  const image = getImage(product.id)

  return (
    <section className="container">
      <Link to="/products" className={styles.back}>← {t.back}</Link>

      <div className={styles.wrapper}>
        <div className={styles.imageBox}>
          {image ? (
            <img src={image} alt={product.name} />
          ) : (
            <span className={styles.placeholder}>{product.brand}</span>
          )}
        </div>

        <div className={styles.info}>
          <p className={styles.brand}>{product.brand}</p>
          <h1>{product.name}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p>{product.desc[lang]}</p>
          <p><strong>{t.size}:</strong> {product.size}</p>

          <div className={styles.qty}>
            <span>{t.quantity}</span>
            <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
            <span>{qty}</span>
            <button onClick={() => setQty(qty + 1)}>+</button>
          </div>

          <div className={styles.buttons}>
            <button className="btn" onClick={() => addToCart(product.id, qty)}>{t.addToCart}</button>
            <button className="btnLight" onClick={() => toggleWishlist(product.id)}>
              {liked ? "♥" : "♡"} {t.wishlist}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ProductDetails