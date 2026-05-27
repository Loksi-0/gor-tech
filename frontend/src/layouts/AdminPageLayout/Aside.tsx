'use client'

import styles from './AdminPageLayout.module.scss'

import Link from 'next/link'
import { ADMIN_PAGES } from '@/constants'
import Marker from '@/icons/Marker'
import Phone from '@/icons/Phone'
import Grid from '@/icons/Grid'
import Truck from '@/icons/Truck'
import Tags from '@/icons/Tags'
import Users from '@/icons/Users'
import IdCard from '@/icons/IdCard'
import Picture from '@/icons/Picture'
import { useEffect, useState } from 'react'
import Button from '@/components/Button'
import Menu from '@/icons/Menu'
import cx from 'clsx'
import useMedia from '@/shared/hooks/useMedia'
import LogoutButton from '@/components/LogoutButton'
import { usePathname } from 'next/navigation'

type AsideProps = {
  role: string
}

const Aside = (props: AsideProps) => {
  const { role } = props

  const { isMobile, isMobileSmall } = useMedia()
  const [isExpanded, setIsExpanded] = useState(true)
  const pathname = usePathname()

  useEffect(() => {
    const onMount = () => {
      setIsExpanded(!(isMobile || isMobileSmall))
    }

    onMount()
  }, [isMobile, isMobileSmall])

  return (
    <>
      <aside
        className={cx(styles.layout__aside, [
          { [styles.expanded]: isExpanded }
        ])}
      >
        <div className={styles.layout__content}>
          <Button
            className={styles.layout__button}
            color='icon'
            onClick={() => {
              setIsExpanded((prev) => !prev)
            }}
          >
            <Menu />
          </Button>
          <nav className={styles.layout__nav}>
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.ORDERS === pathname }
              ])}
              href={ADMIN_PAGES.ORDERS}
            >
              <Marker />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                Заявки
              </p>
            </Link>
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.CALLS === pathname }
              ])}
              href={ADMIN_PAGES.CALLS}
            >
              <Phone />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                Звонки
              </p>
            </Link>
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.CATEGORIES === pathname }
              ])}
              href={ADMIN_PAGES.CATEGORIES}
            >
              <Grid />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                Категории
              </p>
            </Link>
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.PRODUCTS === pathname }
              ])}
              href={ADMIN_PAGES.PRODUCTS}
            >
              <Truck />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                Техника
              </p>
            </Link>
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.TARIFFS === pathname }
              ])}
              href={ADMIN_PAGES.TARIFFS}
            >
              <Tags />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                Тарифы
              </p>
            </Link>
            {role === 'admin' && (
              <>
                <Link
                  className={cx(styles.layout__link, [
                    { [styles.active]: ADMIN_PAGES.USERS === pathname }
                  ])}
                  href={ADMIN_PAGES.USERS}
                >
                  <Users />
                  <p
                    className={cx(styles.layout__title, [
                      { [styles.expanded]: isExpanded }
                    ])}
                  >
                    Пользователи
                  </p>
                </Link>
                <Link
                  className={cx(styles.layout__link, [
                    { [styles.active]: ADMIN_PAGES.MANAGERS === pathname }
                  ])}
                  href={ADMIN_PAGES.MANAGERS}
                >
                  <IdCard />
                  <p
                    className={cx(styles.layout__title, [
                      { [styles.expanded]: isExpanded }
                    ])}
                  >
                    Менеджеры
                  </p>
                </Link>
              </>
            )}
            <Link
              className={cx(styles.layout__link, [
                { [styles.active]: ADMIN_PAGES.CMS === pathname }
              ])}
              href={ADMIN_PAGES.CMS}
            >
              <Picture />
              <p
                className={cx(styles.layout__title, [
                  { [styles.expanded]: isExpanded }
                ])}
              >
                CMS
              </p>
            </Link>
          </nav>
        </div>
        <LogoutButton
          className={cx(styles.layout__logout, [
            { [styles.expanded]: isExpanded }
          ])}
          color='filled'
        >
          Выйти
        </LogoutButton>
      </aside>
      <div className={styles.layout__margin}></div>
    </>
  )
}

export default Aside
