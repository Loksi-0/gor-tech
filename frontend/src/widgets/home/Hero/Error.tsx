import Button from '@/components/Button'
import styles from './Hero.module.scss'
import { PAGES } from '@/constants'
import ErrorMessage from '@/components/ErrorMessage'

const Error = () => {
  return (
    <section
      className={styles.hero}
      aria-labelledby='hero__title'
    >
      <div className={styles.hero__imageSkeleton}></div>
      <div className={styles.hero__body}>
        <div className={styles.hero__title}>
          <h1 id='hero__title'>Аренда спецтехники по городу и области</h1>
          <p>
            Надёжная техника, быстрый выезд, прозрачная стоимость и полный
            контроль заявок в личном кабинете.
          </p>
        </div>
        <ErrorMessage name='преимущества' />
        <Button
          navigate={PAGES.ORDER}
          color='filled'
        >
          Оставить заявку
        </Button>
      </div>
    </section>
  )
}

export default Error
