import Logo from '@/components/Logo'
import styles from './Footer.module.scss'

import cx from 'clsx'
import Link from 'next/link'
import { PAGES } from '@/constants'
import catchError from '@/shared/functions/catchError'
import { CategoriesService } from '@/api/services'

const Footer = catchError(
  async () => {
    const categories = await CategoriesService.getAll()

    return (
      <footer className={styles.footer}>
        <div className={cx('container', styles.footer__container)}>
          <div className={styles.footer__left}>
            <Logo color='light' />
            <p className={cx('subtitle', styles.footer__pale)}>
              &copy; {new Date().getFullYear()}, ГорТехАренда
            </p>
          </div>
          <ul className={styles.footer__columns}>
            <li className={styles.footer__column}>
              <nav className={styles.footer__navigation}>
                <p className={cx('subtitle', styles.footer__pale)}>КАТАЛОГ</p>
                <ul className={styles.footer__navigationList}>
                  {categories.map((c, index) => {
                    return (
                      <Link
                        key={index}
                        href={`${PAGES.CATALOG}?category=${c.slug}`}
                      >
                        {c.name}
                      </Link>
                    )
                  })}
                </ul>
              </nav>
            </li>
            <li className={styles.footer__column}>
              <nav className={styles.footer__navigation}>
                <p className={cx('subtitle', styles.footer__pale)}>
                  О КОМПАНИИ
                </p>
                <ul className={styles.footer__navigationList}>
                  <li>
                    <Link href={PAGES.CITIES}>Доступные нас. пункты</Link>
                  </li>
                  <li>
                    <Link href={`${PAGES.HOME}#testimonials`}>Отзывы</Link>
                  </li>
                  <li>
                    <Link href={PAGES.PRIVACY_POLICY}>Политика конфиденц.</Link>
                  </li>
                  <li>
                    <Link href={PAGES.OFFER}>Оферта</Link>
                  </li>
                  <li>
                    <Link href={PAGES.CONTACTS}>Контакты</Link>
                  </li>
                </ul>
              </nav>
            </li>
          </ul>
        </div>
      </footer>
    )
  },
  () => null
)

export default Footer
