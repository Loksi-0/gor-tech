import styles from './Hero.module.scss'

import Image from 'next/image'
import image from '@/shared/assets/images/hero-image.jpg'
import Button from '@/components/Button'
import { PAGES } from '@/constants'

const Hero = () => {
  return (
    <section
      className={styles.hero}
      aria-labelledby='hero__title'
    >
      <Image
        className={styles.hero__image}
        src={image}
        width={860}
        height={573}
        alt=''
        draggable={false}
      />
      <div className={styles.hero__body}>
        <div className={styles.hero__title}>
          <h1 id='hero__title'>Аренда спецтехники по городу и области</h1>
          <p>
            Надёжная техника, быстрый выезд, прозрачная стоимость и полный
            контроль заявок в личном кабинете.
          </p>
        </div>
        <ul className={styles.hero__list}>
          <li className={styles.hero__item}>Работаем с 2016 года</li>
          <li className={styles.hero__item}>27 единиц собственной техники</li>
          <li className={styles.hero__item}>Выезд от 2 часов</li>
          <li className={styles.hero__item}>Работаем с юрлицами по договору</li>
        </ul>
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

export default Hero
