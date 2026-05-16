import styles from './Hero.module.scss'

import Image from 'next/image'
import Button from '@/components/Button'
import { PAGES } from '@/constants'
import { CmsService } from '@/api/services'
import catchError from '@/shared/functions/catchError'
import Error from './Error'

const Hero = catchError(async () => {
  const cms = await CmsService.get()

  return (
    <section
      className={styles.hero}
      aria-labelledby='hero__title'
    >
      <Image
        className={styles.hero__image}
        src={cms.heroImage}
        width={860}
        height={573}
        alt=''
        draggable={false}
        priority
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
          {cms.advantages.map((a, index) => (
            <li
              key={index}
              className={styles.hero__item}
            >
              {a}
            </li>
          ))}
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
}, Error)

export default Hero
