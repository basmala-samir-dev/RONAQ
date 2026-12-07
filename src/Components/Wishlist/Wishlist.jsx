import { Link } from "react-router-dom"
import { products } from "../../data/products"
import ProductCard from "../ProductCard/ProductCard"

function Wishlist({ shop }) {
  const { t, wishlist } = shop
  const saved = products.filter((p) => wishlist.includes(p.id))

  return (
    <section className="container">
      <h1 className="title">{t.wishlist}</h1>

      {saved.length === 0 ? (
        <>
          <p className="message">{t.wishlistEmpty}</p>
          <Link to="/products" className="btn">{t.continueShopping}</Link>
        </>
      ) : (
        <div className="grid">
          {saved.map((product) => (
            <ProductCard key={product.id} product={product} shop={shop} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Wishlist