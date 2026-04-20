'use client'

import {
  forwardRef,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent
} from 'react'
import styles from './PasswordInput.module.scss'
import Button from '@/components/Button'
import EyeOpen from '@/icons/EyeOpen'
import EyeClosed from '@/icons/EyeClosed'
import cx from 'clsx'

type PasswordInputProps = {
  placeholder: string
  label: string
  error?: string
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric'
  // eslint-disable-next-line no-unused-vars
  onChange?: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void
}

const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(
  (props, ref) => {
    const {
      placeholder,
      label,
      error,
      inputMode = 'text',
      onChange,
      ...rest
    } = props

    const id = useId()
    const [isShown, setIsShown] = useState(false)
    const toggleShow = () => {
      setIsShown((prev) => !prev)
    }

    const inputRef = useRef<HTMLDivElement | null>(null)
    const initialHeight = useRef<number | null>(null)

    useEffect(() => {
      if (!inputRef.current) {
        return
      }

      const height = inputRef.current.clientHeight
      inputRef.current.style.height = `${String(height)}px`
      initialHeight.current = height
    }, [])

    useEffect(() => {
      if (!inputRef.current || !initialHeight.current) {
        return
      }

      const element = inputRef.current

      const newHeight = error ? element.scrollHeight : initialHeight.current
      element.style.height = `${String(newHeight)}px`
    }, [error])

    return (
      <div
        className={styles.passwordInput}
        ref={inputRef}
      >
        <label
          className={styles.passwordInput__label}
          htmlFor={id}
        >
          {label}
        </label>
        <div className={styles.passwordInput__body}>
          <input
            type={isShown ? 'text' : 'password'}
            className={cx(styles.passwordInput__input, [
              { [styles.invalid]: error }
            ])}
            id={id}
            placeholder={placeholder}
            inputMode={inputMode}
            ref={ref}
            {...rest}
            onChange={(e) => {
              e.target.value = e.target.value.replace(/\s/g, '')

              onChange?.(e)
            }}
          />
          <Button
            className={styles.passwordInput__button}
            color='none'
            onClick={toggleShow}
          >
            {isShown ? <EyeOpen /> : <EyeClosed />}
          </Button>
        </div>
        {error && <p className={styles.passwordInput__error}>{error}</p>}
      </div>
    )
  }
)

export default PasswordInput
