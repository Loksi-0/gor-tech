import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type SetStateAction
} from 'react'
import styles from './NumberInput.module.scss'
import cx from 'clsx'
import { toast } from 'sonner'

type NumberInputProps = {
  placeholder: string
  label: string
  measure: string
  value: number
  setValue: Dispatch<SetStateAction<number>>
  error?: string
  required?: boolean
}

const NumberInput = (props: NumberInputProps) => {
  const {
    placeholder,
    label,
    measure,
    value,
    setValue,
    error,
    required = false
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
      className={styles.numberInput}
      ref={inputRef}
    >
      <label
        className={cx(styles.numberInput__label, [
          { [styles.required]: required }
        ])}
        htmlFor={id}
      >
        {label}
      </label>
      <div className={styles.numberInput__body}>
        <input
          className={cx(styles.numberInput__input, [
            { [styles.invalid]: error }
          ])}
          id={id}
          placeholder={placeholder}
          value={value === 0 ? '' : value}
          inputMode='numeric'
          onChange={(e) => {
            const regexp = /^\d*$/
            if (!regexp.test(e.target.value)) {
              toast.error('Можно вводить только цифры')
              return
            }
            setValue(Number(e.target.value))
          }}
          required={required}
        />
        <p>{measure}</p>
      </div>
      {error && <p className={styles.numberInput__error}>{error}</p>}
    </div>
  )
}

export default NumberInput
