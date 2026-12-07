import { useState } from "react"
import { useSearchParams } from "react-router-dom"
import { products } from "../../data/products"
import ProductCard from "../ProductCard/ProductCard"
import styles from "./Products.module.css"

function Products({ shop }) {
  const { t } = shop
  const [params, setParams] = useSearchParams()
  const [brand, setBrand] = useState("all")

  const search = params.get("search") || ""
  const category = params.get("category") || "all"

  const brands = [...new Set(products.map((p) => p.brand))]

  function updateParam(key, value) {
    const newParams = new URLSearchParams(params)
    if (value === "" || value === "all") {
      newParams.delete(key)
    } else {
      newParams.set(key, value)
    }
    setParams(newParams)
  }

  const filtered = products.filter((p) => {
    const text = (p.name + " " + p.brand).toLowerCase()
    const matchSearch = text.includes(search.toLowerCase())
    const matchCategory = category === "all" || p.category === category
    const matchBrand = brand === "all" || p.brand === brand
    return matchSearch && matchCategory && matchBrand
  })

  function categoryClass(name) {
    if (category === name) {
      return styles.tab + " " + styles.activeTab
    }
    return styles.tab
  }

  return (
    <section className="container">
      <h1 className="title">{t.products}</h1>

      <div className={styles.filters}>
        <input
          className={"field " + styles.searchField}
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) => updateParam("search", e.target.value)}
        />

        <div className={styles.tabs}>
          <button className={categoryClass("all")} onClick={() => updateParam("category", "all")}>{t.all}</button>
          <button className={categoryClass("skincare")} onClick={() => updateParam("category", "skincare")}>{t.skincare}</button>
          <button className={categoryClass("haircare")} onClick={() => updateParam("category", "haircare")}>{t.haircare}</button>
        </div>

        <select className={"field " + styles.select} value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="all">{t.allBrands}</option>
          {brands.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <p className="message">{t.noProducts}</p>
      ) : (
        <div className="grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} shop={shop} />
          ))}
        </div>
      )}
    </section>
  )
}

export default Products