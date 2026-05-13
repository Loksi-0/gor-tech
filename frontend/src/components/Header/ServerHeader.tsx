import styles from './Header.module.scss'

import Logo from '../Logo'
import cx from 'clsx'
import ContactPhone from '../ContactPhone'
import Button from '../Button'
import AccountButton from '../AccountButton'
import BurgerMenu from '../BurgerMenu'
import { PAGES } from '@/constants'
import CallModal from './CallModal/CallModal'
import catchError from '@/shared/functions/catchError'
import { CmsService } from '@/api/services'

const ServerHeader = catchError(
  async () => {
    const cms = await CmsService.get()

    return (
      <header className={styles.header}>
        <div className={cx('container', styles.header__container)}>
          <Logo color='dark' />
          <div className={cx('hidden-mobile', styles.header__body)}>
            <ContactPhone phone={cms.phone} />
            <CallModal />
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
  },
  () => {
    return (
      <header className={styles.header}>
        <div className={cx('container', styles.header__container)}>
          <Logo color='dark' />
          <div className={cx('hidden-mobile', styles.header__body)}>
            <p>не удалось загрузить телефон</p>
            <CallModal />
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
)

export default ServerHeader
