import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Login.module.css"

function Login({ shop }) {
  const { t, setUser } = shop
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem("ronaqUsers")) || []
    const found = users.find((u) => u.email === email && u.password === password)

    if (found) {
      setUser({ name: found.name, email: found.email })
      navigate("/")
    } else {
      setError(t.wrongLogin)
    }
  }

  return (
    <section className={"container " + styles.box}>
      <h1 className="title">{t.loginTitle}</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className="field" type="email" placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="field" type="password" placeholder={t.password} value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className={styles.error}>{error}</p>}
        <button className="btn" type="submit">{t.login}</button>
      </form>
      <p className={styles.switch}>{t.noAccount} <Link to="/register">{t.register}</Link></p>
    </section>
  )
}

export default Login