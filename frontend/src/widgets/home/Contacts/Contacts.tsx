import styles from './Contacts.module.scss'

const Contacts = () => {
  return (
    <section className={styles.contacts}>
      <div className={styles.contacts__text}>
        <h3>Остались вопросы? Напишите нам</h3>
        <p>по любым деловым вопросам</p>
      </div>
      <a href='mailto:contact@gortex.com' className={styles.contacts__body}>
        <h2>contact@gortex.com</h2>
      </a>
    </section>
  )
}

export default Contacts
