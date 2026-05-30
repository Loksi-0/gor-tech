'use client'

import Preloader from '@/components/Preloader'
import styles from './Button.module.scss'

import cx from 'clsx'
import { useRouter } from 'next/navigation'
import {
  forwardRef,
  useMemo,
  type MouseEventHandler,
  type PropsWithChildren
} from 'react'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type ButtonProps = PropsWithChildren<{
  color:
    | 'filled'
    | 'outlined'
    | 'roundedLight'
    | 'red'
    | 'redPale'
    | 'green'
    | 'icon'
    | 'none'
  type?: 'button' | 'submit' | 'reset'
  onClick?: MouseEventHandler<HTMLButtonElement>
  disabled?: boolean
  small?: boolean
  className?: string
  navigate?: string
  loading?: boolean
  animate?: boolean
}>

const Button = forwardRef<HTMLButtonElement, ButtonProps>((props, ref) => {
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
    animate = false,
    ...rest
  } = props
  const router = useRouter()

  const animationRef = useAutoAnimate<HTMLButtonElement>([props], {
    height: false
  })
  const onClickAction = navigate
    ? () => {
        if (navigate === 'back') {
          router.back()
        } else {
          router.push(navigate)
        }
      }
    : onClick

  const combinedRef = useMemo(
    () => (node: HTMLButtonElement) => {
      animationRef.current = animate ? node : null

      if (typeof ref === 'function') {
        ref(node)
      } else if (ref) {
        ref.current = node
      }
    },
    [ref, animationRef]
  )

  return (
    <button
      {...rest}
      ref={combinedRef}
      type={type}
      className={cx(styles[color], className, {
        [styles.button]: color !== 'none',
        [styles.disabled]: disabled,
        [styles.small]: small
      })}
      disabled={disabled || loading}
      onClick={onClickAction}
    >
      {loading ? <Preloader size={30} /> : children}
    </button>
  )
})

export default Button
