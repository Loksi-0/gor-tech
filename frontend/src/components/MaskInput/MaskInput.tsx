import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type SetStateAction
} from 'react'
import styles from './MaskInput.module.scss'
import cx from 'clsx'
import { IMaskInput } from 'react-imask'

type MaskInputProps = {
  placeholder: string
  label: string
  value: string
  setValue: Dispatch<SetStateAction<string>>
  mask: string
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

const MaskInput = (props: MaskInputProps) => {
  const {
    placeholder,
    label,
    value,
    setValue,
    error,
    mask,
    inputMode = 'text',
    required = false,
    trim = false
  } = props
  const id = useId()
  const inputRef = useRef<HTMLDivElement | null>(null)
  const initialHeight = useRef<number | null>(null)
  const maskRef = useRef(null)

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
      className={styles.maskInput}
      ref={inputRef}
    >
      <label
        className={cx(styles.maskInput__label, [
          { [styles.required]: required }
        ])}
        htmlFor={id}
      >
        {label}
      </label>
      <IMaskInput
        mask={mask}
        className={cx(styles.maskInput__input, [{ [styles.invalid]: error }])}
        id={id}
        value={value}
        ref={maskRef}
        placeholder={placeholder}
        inputMode={inputMode}
        onAccept={(value) => {
          if (trim) {
            setValue(value.trim())
          } else {
            setValue(value)
          }
        }}
        required={required}
      />
      {error && <p className={styles.maskInput__error}>{error}</p>}
    </div>
  )
}

export default MaskInput
