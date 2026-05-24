/* eslint-disable @typescript-eslint/no-unnecessary-condition */
'use client'

import styles from './Modal.module.scss'
import { createContext, type PropsWithChildren } from 'react'
import { createPortal } from 'react-dom'
import cx from 'clsx'
import useModal from './useModal'
import { observer } from 'mobx-react-lite'
import Button from '../Button'
import OrderLabel from '../OrderLabel'
import { modalStore } from '@/stores/modal.store'
import Cross from '@/icons/Cross'
import isClient from '@/shared/functions/isClient'
import useIsMounted from '@/shared/hooks/useIsMounted'

type ModalProps = PropsWithChildren<{
  isOpen: boolean
  onClose: () => void
  title: string
  inOrder?: boolean
  className?: string
  fixedHeight?: boolean
}>

export const ModalContext = createContext<ModalProps | null>(null)

const Modal = observer((props: ModalProps) => {
  const {
    isOpen,
    children,
    onClose,
    title,
    inOrder = false,
    className,
    fixedHeight = false
  } = props
  const { isClosing, closeModal, overlayRef, containerRef } = useModal(onClose)
  const { isMounted } = useIsMounted()

  const modalRoot = isClient ? document.getElementById('modal-root') : null

  if (!modalRoot || !isOpen || !isMounted) {
    return null
  }

  return createPortal(
    <ModalContext.Provider value={props}>
      <div
        ref={overlayRef}
        className={cx(styles.modal, [{ [styles.closing]: isClosing }])}
        onClick={(e) => {
          if (
            e.target === overlayRef?.current ||
            e.target === containerRef?.current
          ) {
            closeModal()
          }
        }}
      >
        <div
          ref={containerRef}
          className={cx(styles.modal__container, 'container', [
            { [styles.fixedHeight]: fixedHeight }
          ])}
        >
          <div
            className={cx(styles.modal__inner, className, [
              { [styles.fixedHeight]: fixedHeight }
            ])}
          >
            <header className={styles.modal__header}>
              <div className={styles.modal__headerBody}>
                {inOrder && <OrderLabel status={modalStore.orderStatus} />}
                <h1 className='h3'>{title}</h1>
              </div>
              <Button
                className={styles.modal__headerButton}
                color='icon'
                onClick={closeModal}
              >
                <Cross />
              </Button>
            </header>
            <div className={cx(styles.modal__body, 'hide-scrollbar')}>
              {children}
            </div>
          </div>
        </div>
      </div>
    </ModalContext.Provider>,
    modalRoot
  )
})

export default Modal
