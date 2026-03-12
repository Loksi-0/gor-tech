import styles from './Header.module.scss'

import Logo from '../Logo/Logo'
import cx from 'clsx'
import ContactPhone from '@/components/ContactPhone/ContactPhone'
import Button from '@/components/Button/Button'
import AccountButton from '@/components/AccountButton/AccountButton'
import BurgerMenu from '@/components/BurgerMenu/BurgerMenu'
import { PAGES } from '@/constants/pages'

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={cx('container', styles.header__container)}>
        <Logo color='dark' />
        <div className={cx('hidden-mobile', styles.header__body)}>
          <ContactPhone />
          <Button
            color='outlined'
            small
          >
            Заказать звонок
          </Button>
          <Button
            navigate={PAGES.ORDER}
            color='filled'
            small
          >
            Оставить заявку
          </Button>
          <AccountButton />
        </div>
        <div className={cx('visible-mobile', styles.header__menu)}>
          <BurgerMenu />
        </div>
      </div>
    </header>
  )
}

export default Header
