import { useId } from 'react'
import styles from './MaskInput.module.scss'
import cx from 'clsx'
import { IMaskInput } from 'react-imask'
import { Controller, useFormContext } from 'react-hook-form'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import type { InputMode } from '@/types/globals'

type MaskInputProps = {
  name: string
  placeholder: string
  label: string
  mask: string
  error?: string
  required?: boolean
  inputMode?: InputMode
  onChange?: () => void
  className?: string
}

const MaskInput = (props: MaskInputProps) => {
  const {
    name,
    placeholder,
    label,
    error,
    mask,
    inputMode = 'text',
    required = false,
    onChange: propsOnChange,
    className
  } = props

  const id = useId()
  const inputRef = useAutoAnimate([error], { width: false })
  const { control } = useFormContext()

  return (
    <div
      className={cx(styles.maskInput, className)}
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
      <Controller<Record<string, string>, string>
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
              propsOnChange?.()
            }}
          />
        )}
      />
      {error && <p className={styles.maskInput__error}>{error}</p>}
    </div>
  )
}

export default MaskInput
