import { Link } from "react-router-dom"
import { products } from "../../data/products"
import Hero from "../Hero/Hero"
import ProductCard from "../ProductCard/ProductCard"
import styles from "./Home.module.css"

function Home({ shop }) {
  const { t } = shop
  const featured = products.slice(0, 4)
  const brands = [...new Set(products.map((p) => p.brand))]

  return (
    <>
      <Hero shop={shop} />

      <section className="container">
        <h2 className="title">{t.shopByCategory}</h2>
        <div className={styles.categories}>
          <Link to="/products?category=skincare" className={styles.category + " " + styles.mint}>
            {t.skincare}
          </Link>
          <Link to="/products?category=haircare" className={styles.category + " " + styles.lavender}>
            {t.haircare}
          </Link>
        </div>
      </section>

      <section className="container">
        <h2 className="title">{t.featured}</h2>
        <div className="grid">
          {featured.map((product) => (
            <ProductCard key={product.id} product={product} shop={shop} />
          ))}
        </div>
        <div className={styles.more}>
          <Link to="/products" className="btnLight">{t.viewAll}</Link>
        </div>
      </section>

      <section className={styles.brandsBox}>
        <div className="container">
          <h2 className="title">{t.brandsTitle}</h2>
          <div className={styles.brands}>
           {brands.filter(brand => brand.trim()).map(brand => (
              <span key={brand} className={styles.brand}>{brand}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className="title">{t.whyTitle}</h2>
        <div className={styles.why}>
          <div className={styles.whyItem}>
            <h3>{t.why1Title}</h3>
            <p>{t.why1Text}</p>
          </div>
          <div className={styles.whyItem}>
            <h3>{t.why2Title}</h3>
            <p>{t.why2Text}</p>
          </div>
          <div className={styles.whyItem}>
            <h3>{t.why3Title}</h3>
            <p>{t.why3Text}</p>
          </div>
        </div>
      </section>
    </>
  )
}

export default Home