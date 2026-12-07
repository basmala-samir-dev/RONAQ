import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import styles from "./Register.module.css"

function Register({ shop }) {
  const { t, setUser } = shop
  const navigate = useNavigate()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")

  function handleSubmit(e) {
    e.preventDefault()
    const users = JSON.parse(localStorage.getItem("ronaqUsers")) || []

    if (password.length < 6) {
      setError(t.passwordShort)
      return
    }
    if (password !== confirm) {
      setError(t.passwordMatch)
      return
    }
    if (users.find((u) => u.email === email)) {
      setError(t.emailUsed)
      return
    }

    users.push({ name: name, email: email, password: password })
    localStorage.setItem("ronaqUsers", JSON.stringify(users))
    setUser({ name: name, email: email })
    navigate("/")
  }

  return (
    <section className={"container " + styles.box}>
      <h1 className="title">{t.registerTitle}</h1>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input className="field" placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="field" type="email" placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="field" type="password" placeholder={t.password} value={password} onChange={(e) => setPassword(e.target.value)} required />
        <input className="field" type="password" placeholder={t.confirmPassword} value={confirm} onChange={(e) => setConfirm(e.target.value)} required />
        {error && <p className={styles.error}>{error}</p>}
        <button className="btn" type="submit">{t.register}</button>
      </form>
      <p className={styles.switch}>{t.haveAccount} <Link to="/login">{t.login}</Link></p>
    </section>
  )
}

export default Register