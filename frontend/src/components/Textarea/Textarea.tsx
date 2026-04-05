import {
  useEffect,
  useId,
  useRef,
  type Dispatch,
  type SetStateAction
} from 'react'
import styles from './Textarea.module.scss'
import cx from 'clsx'

type TextareaProps = {
  label: string
  placeholder: string
  value: string
  setValue: Dispatch<SetStateAction<string>>
  error?: string
  required?: boolean
}

const Textarea = (props: TextareaProps) => {
  const { label, placeholder, value, setValue, error, required = false } = props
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
      className={styles.textarea}
      ref={inputRef}
    >
      <label
        className={cx(styles.textarea__label, [
          { [styles.required]: required }
        ])}
        htmlFor={id}
      >
        {label}
      </label>
      <textarea
        id={id}
        className={cx(styles.textarea__textarea, [{ [styles.invalid]: error }])}
        placeholder={placeholder}
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
        }}
        required={required}
      />
      {error && <p className={styles.textarea__error}>{error}</p>}
    </div>
  )
}

export default Textarea
