'use client'

import styles from './BurgerMenu.module.scss'

import ContactPhone from '@/components/ContactPhone/ContactPhone'
import Button from '@/components/Button/Button'
import AccountButton from '@/components/AccountButton/AccountButton'
import { useRef, useState } from 'react'
import cx from 'clsx'
import Menu from '@/icons/Menu'
import Cross from '@/icons/Cross'

const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)

  const toggleOpen = () => {
    document.documentElement.classList.toggle('is-lock')

    setIsOpen((prev) => !prev)
  }

  return (
    <>
      <Button
        color='none'
        className={styles.button}
        onClick={toggleOpen}
      >
        <Menu />
      </Button>
      {isOpen && (
        <div
          className={styles.menu__overlay}
          onClick={toggleOpen}
        ></div>
      )}
      <div
        ref={menuRef}
        className={cx(styles.menu, { [styles.open]: isOpen })}
      >
        <header className={styles.menu__header}>
          <Button
            color='none'
            className={styles.button}
            onClick={toggleOpen}
          >
            <Cross />
          </Button>
        </header>
        <div className={styles.menu__body}>
          <ContactPhone />
          <Button
            color='outlined'
            small
          >
            Заказать звонок
          </Button>
          <Button
            color='filled'
            small
          >
            Оставить заявку
          </Button>
          <AccountButton />
        </div>
      </div>
    </>
  )
}

export default BurgerMenu
