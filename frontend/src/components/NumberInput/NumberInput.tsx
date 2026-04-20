import { useEffect, useId, useRef } from 'react'
import styles from './NumberInput.module.scss'
import cx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'

type NumberInputProps = {
  placeholder: string
  label: string
  measure: string
  name: string
  error?: string
  required?: boolean
  max?: number
  min?: number
}

const NumberInput = (props: NumberInputProps) => {
  const {
    placeholder,
    label,
    measure,
    error,
    name,
    required = false,
    max,
    min,
    ...rest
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
        <Controller
          name={name}
          control={control}
          render={({ field: { onChange, value, ref: controllerRef } }) => (
            <input
              {...rest}
              id={id}
              ref={controllerRef}
              value={value || ''}
              className={cx(styles.numberInput__input, {
                [styles.invalid]: error
              })}
              placeholder={placeholder}
              inputMode='numeric'
              type='number'
              onChange={(e) => {
                const val = e.target.value

                if (!/^-?\d*$/.test(val)) {
                  return
                }

                const intVal = Number(val)
                if ((max && intVal > max) || (min && intVal < min)) {
                  return
                }

                onChange(intVal)
              }}
            />
          )}
        />
        <p>{measure}</p>
      </div>
      {error && <p className={styles.numberInput__error}>{error}</p>}
    </div>
  )
}

export default NumberInput
