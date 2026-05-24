'use client'

import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import styles from './TileRadioInput.module.scss'
import cx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'

type TileRadioInputProps = {
  name: string
  options: {
    title: string
    value: string | number
  }[]
  label?: string
  required?: boolean
  error?: string
}

const TileRadioInput = (props: TileRadioInputProps) => {
  const { name, options, label, required = false, error } = props

  const { control } = useFormContext()
  const radioRef = useAutoAnimate([error], { width: false })

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange, value, ref: controllerRef } }) => (
        <div
          ref={radioRef}
          className={styles.radio}
        >
          {label && (
            <div
              className={cx(styles.radio__label, [
                { [styles.required]: required }
              ])}
            >
              {label}
            </div>
          )}
          <div className={styles.radio__body}>
            {options.map((e, index) => {
              return (
                <button
                  className={cx(styles.radio__button, [
                    { [styles.active]: value === e.value },
                    { [styles.error]: error }
                  ])}
                  key={index}
                >
                  <input
                    className={styles.radio__input}
                    type='radio'
                    checked={value === e.value}
                    value={e.value}
                    ref={controllerRef}
                    onChange={() => {
                      onChange(e.value)
                    }}
                  />
                  <div>{e.title}</div>
                </button>
              )
            })}
          </div>
          {error && <p className={styles.radio__error}>{error}</p>}
        </div>
      )}
    />
  )
}

export default TileRadioInput
