import { Link } from "react-router-dom"
import styles from "./Footer.module.css"

function Footer({ shop }) {
  const { t } = shop

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div>
          <h3 className={styles.logo}>RONAQ</h3>
          <p>{t.footerText}</p>
        </div>
        <div className={styles.links}>
          <Link to="/">{t.home}</Link>
          <Link to="/products">{t.products}</Link>
          <Link to="/about">{t.about}</Link>
          <Link to="/contact">{t.contact}</Link>
        </div>
      </div>
      <p className={styles.copy}>© 2026 RONAQ. {t.rights}</p>
    </footer>
  )
}

export default Footer