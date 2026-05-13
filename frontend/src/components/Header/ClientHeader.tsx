'use client'

import styles from './Header.module.scss'

import Logo from '../Logo'
import cx from 'clsx'
import ContactPhone from '../ContactPhone'
import Button from '../Button'
import AccountButton from '../AccountButton'
import BurgerMenu from '../BurgerMenu'
import { PAGES } from '@/constants'
import CallModal from './CallModal/CallModal'
import { useCms } from '@/api/query/cms/useCms'
import Skeleton from '../Skeleton'

const ClientHeader = () => {
  const { data: cms } = useCms()

  return (
    <header className={styles.header}>
      <div className={cx('container', styles.header__container)}>
        <Logo color='dark' />
        <div className={cx('hidden-mobile', styles.header__body)}>
          {cms ? (
            <ContactPhone phone={cms.phone} />
          ) : (
            <Skeleton
              width='150px'
              height='30px'
            />
          )}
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

export default ClientHeader
