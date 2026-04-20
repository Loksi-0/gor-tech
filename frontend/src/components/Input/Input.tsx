'use client'

import { forwardRef, useEffect, useId, useRef, type ChangeEvent } from 'react'
import styles from './Input.module.scss'
import cx from 'clsx'

type InputProps = {
  placeholder: string
  label: string
  error?: string
  inputMode?:
    | 'email'
    | 'none'
    | 'text'
    | 'decimal'
    | 'numeric'
    | 'tel'
    | 'search'
    | 'url'
  preventSpaces?: boolean
  required?: boolean
  // eslint-disable-next-line no-unused-vars
  onChange?: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void
}

const Input = forwardRef<HTMLInputElement, InputProps>((props, ref) => {
  const {
    placeholder,
    label,
    error,
    inputMode = 'text',
    preventSpaces = false,
    onChange,
    required = false,
    ...rest
  } = props
  const id = useId()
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
      className={styles.input}
      ref={inputRef}
    >
      <label
        className={cx(styles.input__label, [{ [styles.required]: required }])}
        htmlFor={id}
      >
        {label}
      </label>
      <input
        {...rest}
        className={cx(styles.input__input, [{ [styles.invalid]: error }])}
        id={id}
        placeholder={placeholder}
        ref={ref}
        inputMode={inputMode}
        onChange={(e) => {
          if (preventSpaces) {
            e.target.value = e.target.value.replace(/\s/g, '')
          }

          onChange?.(e)
        }}
      />
      {error && <p className={styles.input__error}>{error}</p>}
    </div>
  )
})

export default Input
