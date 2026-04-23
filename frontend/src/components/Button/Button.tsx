'use client'

import Preloader from '@/components/Preloader'
import styles from './Button.module.scss'

import cx from 'clsx'
import { useRouter } from 'next/navigation'
import { useRef, type MouseEventHandler, type PropsWithChildren } from 'react'
import useAnimate from '@/shared/hooks/useAnimate'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type ButtonProps = PropsWithChildren<{
  color: 'filled' | 'outlined' | 'roundedLight' | 'red' | 'icon' | 'none'
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  small?: boolean
  className?: string
  navigate?: string
  loading?: boolean
  animate?: boolean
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
    navigate,
    loading = false,
    animate = false
  } = props
  const router = useRouter()

  const buttonRef = useAutoAnimate<HTMLButtonElement>([props])
  const onClickAction = navigate
    ? () => {
        if (navigate === 'back') {
          router.back()
        } else {
          router.push(navigate)
        }
      }
    : onClick

  return (
    <button
      ref={animate ? buttonRef : null}
      type={type}
      className={cx(styles.button, styles[color], className, {
        [styles.disabled]: disabled,
        [styles.small]: small
      })}
      disabled={disabled || loading}
      onClick={onClickAction}>
      {loading ? <Preloader size={30} /> : children}
    </button>
  )
}

export default Button
