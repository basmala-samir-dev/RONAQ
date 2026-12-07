import { useState } from "react"
import styles from "./Contact.module.css"

function Contact({ shop }) {
  const { t } = shop
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // there is no backend yet, so the message is not sent anywhere
    setSent(true)
    setName("")
    setEmail("")
    setMessage("")
  }

  return (
    <section className={"container " + styles.contact}>
      <h1 className="title">{t.contactTitle}</h1>
      <p>{t.contactText}</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <input className="field" placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} required />
        <input className="field" type="email" placeholder={t.email} value={email} onChange={(e) => setEmail(e.target.value)} required />
        <textarea className="field" rows="5" placeholder={t.message} value={message} onChange={(e) => setMessage(e.target.value)} required />
        <button className="btn" type="submit">{t.send}</button>
        {sent && <p className={styles.success}>{t.contactThanks}</p>}
      </form>
    </section>
  )
}

export default Contact