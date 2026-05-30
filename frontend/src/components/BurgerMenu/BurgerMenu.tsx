'use client'

import styles from './BurgerMenu.module.scss'

import ContactPhone from '@/components/ContactPhone'
import Button from '@/components/Button'
import { useRef, useState, type PropsWithChildren } from 'react'
import cx from 'clsx'
import Menu from '@/icons/Menu'
import Cross from '@/icons/Cross'
import { useCms } from '@/api/query/cms/useCms'

const BurgerMenu = ({ children }: PropsWithChildren) => {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement | null>(null)
  const { data: cms } = useCms()

  const toggleOpen = () => {
    document.documentElement.classList.toggle('is-lock')

    setIsOpen((prev) => !prev)
  }

  return (
    <>
      <Button
        color='icon'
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
            color='icon'
            className={styles.button}
            onClick={toggleOpen}
          >
            <Cross />
          </Button>
        </header>
        <div className={styles.menu__body}>
          {cms && <ContactPhone phone={cms.phone} />}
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
          {children}
        </div>
      </div>
    </>
  )
}

export default BurgerMenu
