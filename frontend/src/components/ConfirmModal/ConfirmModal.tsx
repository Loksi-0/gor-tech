/* eslint-disable @typescript-eslint/no-unnecessary-condition */
'use client'

import { confirmStore } from '@/stores/confirm.store'
import styles from './ConfirmModal.module.scss'
import Button from '../Button'
import { observer } from 'mobx-react-lite'
import useConfirmModal from './useConfirmModal'
import { useEffect } from 'react'
import cx from 'clsx'

const ConfirmModal = observer(() => {
  const { overlayRef, action, isClosing } = useConfirmModal()

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && confirmStore.isOpen) {
        action(confirmStore.cancel)
      }
    }

    window.addEventListener('keydown', onEsc)

    return () => {
      window.removeEventListener('keydown', onEsc)
    }
  }, [])

  if (!confirmStore.isOpen) {
    return null
  }

  return (
    <div
      className={cx(styles.modal, [{ [styles.closing]: isClosing }])}
      onClick={(e) => {
        if (e.target === overlayRef?.current) {
          action(confirmStore.cancel)
        }
      }}
      ref={overlayRef}
    >
      <div className={styles.modal__inner}>
        <h4 className={styles.modal__title}>{confirmStore.options?.title}</h4>
        {confirmStore.options?.subtitle && (
          <p className={styles.modal__subtitle}>
            {confirmStore.options?.subtitle}
          </p>
        )}
        <div className={styles.modal__buttons}>
          <Button
            className={styles.modal__button}
            color='red'
            onClick={() => {
              action(confirmStore.confirm)
            }}
          >
            {confirmStore.options?.buttonText}
          </Button>
          <Button
            className={styles.modal__button}
            color='outlined'
            onClick={() => {
              action(confirmStore.cancel)
            }}
          >
            Назад
          </Button>
        </div>
      </div>
    </div>
  )
})

export default ConfirmModal
