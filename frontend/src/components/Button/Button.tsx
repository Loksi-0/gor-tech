'use client'

import styles from './Button.module.scss'

import cx from 'clsx'
import { useRouter } from 'next/navigation'
import type { MouseEventHandler, PropsWithChildren } from 'react'

type ButtonProps = PropsWithChildren<{
  color: 'filled' | 'outlined' | 'none'
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  small?: boolean
  className?: string
  navigate?: string
}>

const Button = (props: ButtonProps) => {
  const {
    color,
    children,
    type = 'button',
    disabled = false,
    small = false,
    className = '',
    onClick,
    navigate
  } = props

  const router = useRouter()

  return (
    <button
      type={type}
      className={cx(styles.button, styles[color], className, {
        [styles.disabled]: disabled,
        [styles.small]: small
      })}
      disabled={disabled}
      onClick={
        navigate
          ? () => {
              router.push(navigate)
            }
          : onClick
      }
    >
      {children}
    </button>
  )
}

export default Button
