import { useEffect, useId, useRef } from 'react'
import styles from './MaskInput.module.scss'
import cx from 'clsx'
import { IMaskInput } from 'react-imask'
import { Controller, useFormContext } from 'react-hook-form'

type MaskInputProps = {
  name: string
  placeholder: string
  label: string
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
}

const MaskInput = (props: MaskInputProps) => {
  const {
    name,
    placeholder,
    label,
    error,
    mask,
    inputMode = 'text',
    required = false
  } = props
  const id = useId()
  const inputRef = useRef<HTMLDivElement | null>(null)
  const initialHeight = useRef<number | null>(null)
  const { control } = useFormContext()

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
      <Controller
        name={name}
        control={control}
        render={({ field: { onChange, value, ref: controllerRef } }) => (
          <IMaskInput
            ref={controllerRef}
            mask={mask}
            className={cx(styles.maskInput__input, [
              { [styles.invalid]: error }
            ])}
            id={id}
            value={value}
            placeholder={placeholder}
            inputMode={inputMode}
            onAccept={(val) => {
              onChange(val)
            }}
          />
        )}
      />
      {error && <p className={styles.maskInput__error}>{error}</p>}
    </div>
  )
}

export default MaskInput
