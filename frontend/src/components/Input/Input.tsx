import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type Ref,
  type SetStateAction
} from 'react'
import styles from './Input.module.scss'
import cx from 'clsx'

type InputProps = {
  placeholder: string
  label: string
  value: string
  setValue: Dispatch<SetStateAction<string>>
  error?: string
  required?: boolean
  inputMode?:
    | 'email'
    | 'none'
    | 'text'
    | 'decimal'
    | 'numeric'
    | 'tel'
    | 'search'
    | 'url'
  trim?: boolean
}

const Input = (props: InputProps) => {
  const {
    placeholder,
    label,
    value,
    setValue,
    error,
    inputMode = 'text',
    required = false,
    trim = false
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
        className={cx(styles.input__input, [{ [styles.invalid]: error }])}
        id={id}
        value={value}
        placeholder={placeholder}
        inputMode={inputMode}
        onChange={(e) => {
          if (trim) {
            setValue(e.target.value.trim())
          } else {
            setValue(e.target.value)
          }
        }}
        required={required}
      />
      {error && <p className={styles.input__error}>{error}</p>}
    </div>
  )
}

export default Input
