import styles from './Header.module.scss'

import Logo from '../Logo'
import cx from 'clsx'
import ContactPhone from '../ContactPhone'
import Button from '../Button'
import AccountButton from '../AccountButton'
import BurgerMenu from '../BurgerMenu'
import { PAGES } from '@/constants'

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
          <BurgerMenu>
            <AccountButton />
          </BurgerMenu>
        </div>
      </div>
    </header>
  )
}

export default Header
