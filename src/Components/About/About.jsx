import styles from "./About.module.css"

function About({ shop }) {
  const { t } = shop

  return (
    <section className={"container " + styles.about}>
      <h1 className="title">{t.aboutTitle}</h1>
      <p>{t.about1}</p>
      <p>{t.about2}</p>
    </section>
  )
}

export default About