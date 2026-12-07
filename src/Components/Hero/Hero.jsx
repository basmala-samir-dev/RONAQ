import { Link } from "react-router-dom"
import heroImage from "../../assets/images/RONAQ.jpeg"
import styles from "./Hero.module.css"

function Hero({ shop }) {
  const { t } = shop

  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <h1 className={styles.title}>{t.tagline}</h1>
          <p className={styles.desc}>{t.heroText}</p>
          <Link to="/products" className="btn">{t.shopNow}</Link>
        </div>
        <img className={styles.image} src={heroImage} alt="RONAQ skincare and haircare products" />
      </div>
    </section>
  )
}

export default Hero