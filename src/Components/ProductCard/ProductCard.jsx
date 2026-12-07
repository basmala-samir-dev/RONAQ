import { Link } from "react-router-dom"
import { FiHeart } from "react-icons/fi"
import { FaHeart } from "react-icons/fa"
import { getImage } from "../../data/products"
import styles from "./ProductCard.module.css"

function ProductCard({ product, shop }) {
  const { t, wishlist, toggleWishlist, addToCart } = shop
  const liked = wishlist.includes(product.id)
  const image = getImage(product.id)

  return (
    <div className={styles.card}>
      <button className={styles.heart} onClick={() => toggleWishlist(product.id)}>
        {liked ? <FaHeart /> : <FiHeart />}
      </button>

      <Link to={"/products/" + product.id} className={styles.imageBox}>
        {image ? (
          <img src={image} alt={product.name} />
        ) : (
          <span className={styles.placeholder}>{product.brand}</span>
        )}
      </Link>

      <div className={styles.info}>
        <p className={styles.brand}>{product.brand}</p>
        <Link to={"/products/" + product.id} className={styles.name}>{product.name}</Link>
        <p className={styles.size}>{product.size}</p>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
        <button className="btn" onClick={() => addToCart(product.id)}>{t.addToCart}</button>
      </div>
    </div>
  )
}

export default ProductCard