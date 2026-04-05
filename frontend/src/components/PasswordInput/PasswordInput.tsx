'use client'

import {
  useEffect,
  useId,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction
} from 'react'
import styles from './PasswordInput.module.scss'
import Button from '@/components/Button'
import EyeOpen from '@/icons/EyeOpen'
import EyeClosed from '@/icons/EyeClosed'
import cx from 'clsx'

type PasswordInputProps = {
  placeholder: string
  label: string
  value: string
  setValue: Dispatch<SetStateAction<string>>
  error?: string
  inputMode?: 'none' | 'text' | 'decimal' | 'numeric'
}

const PasswordInput = (props: PasswordInputProps) => {
  const {
    placeholder,
    label,
    value,
    setValue,
    error,
    inputMode = 'text'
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
          value={value}
          inputMode={inputMode}
          onChange={(e) => {
            setValue(e.target.value.trim())
          }}
          required={true}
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

export default PasswordInput
