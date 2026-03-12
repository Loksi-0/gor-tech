import styles from './About.module.scss'

import Button from '@/components/Button/Button'
import { PAGES } from '@/constants/pages'
import cx from 'clsx'

const About = () => {
  return (
    <section className={styles.about}>
      <div className={cx('container', styles.about__container)}>
        <div className={styles.about__advantage}></div>
        <div className={styles.about__advantage}>
          <div className={styles.about__title}>
            <h2>Быстро и без задержек</h2>
            <p>
              Подтверждаем заявки в течение 15 минут и направляем технику точно
              к назначенному времени. Работаем без переносов и сбоев — вы
              заранее знаете, когда начнутся работы.
            </p>
          </div>
          <Button
            color='filled'
            navigate='#testimonials'
          >
            Посмотреть отзывы
          </Button>
        </div>
        <div className={styles.about__advantage}>
          <div className={styles.about__title}>
            <h2>Работаем по городу и области</h2>
            <p>
              Осуществляем подачу техники как в пределах города, так и по всей
              области. Рассчитываем стоимость с учётом расстояния и заранее
              фиксируем её в заявке без скрытых доплат.
            </p>
          </div>
          <Button
            color='filled'
            navigate={PAGES.CITIES}
          >
            Посмотреть список нас. пунктов
          </Button>
        </div>
        <div className={styles.about__advantage}></div>
      </div>
    </section>
  )
}

export default About
