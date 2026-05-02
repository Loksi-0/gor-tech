/* eslint-disable @typescript-eslint/no-unnecessary-condition */
'use client'

import { choiceStore } from '@/stores/choice.store'
import styles from './ChoiceModal.module.scss'
import Button from '../Button'
import { observer } from 'mobx-react-lite'
import useConfirmModal from './useChoiceModal'
import { useEffect } from 'react'
import cx from 'clsx'

const ChoiceModal = observer(() => {
  const { overlayRef, action, isClosing } = useConfirmModal()

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && choiceStore.isOpen) {
        action(choiceStore.cancel)
      }
    }

    window.addEventListener('keydown', onEsc)

    return () => {
      window.removeEventListener('keydown', onEsc)
    }
  }, [])

  if (!choiceStore.isOpen || !choiceStore.options) {
    return null
  }

  return (
    <div
      className={cx(styles.modal, [{ [styles.closing]: isClosing }])}
      onClick={(e) => {
        if (e.target === overlayRef?.current) {
          action(choiceStore.cancel)
        }
      }}
      ref={overlayRef}
    >
      <div className={styles.modal__inner}>
        <h4 className={styles.modal__title}>{choiceStore.options?.title}</h4>
        {choiceStore.options.subtitle && (
          <p className={styles.modal__subtitle}>
            {choiceStore.options.subtitle}
          </p>
        )}
        <div className={styles.modal__buttons}>
          {choiceStore.options.options.map((o, i) => (
            <Button
              small
              key={i}
              className={styles.modal__button}
              color={o.color}
              onClick={(e) => {
                action(() => {
                  o.onClick(e)
                  choiceStore.confirm()
                })
              }}
            >
              {o.text}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
})

export default ChoiceModal
