'use client'

import styles from './RadioInput.module.scss'
import cx from 'clsx'
import { Controller, useFormContext } from 'react-hook-form'
import { randomCode } from '@/shared/functions/randomCode'

type RadioInputProps = {
  name: string
  options: {
    title: string
    value: string
  }[]
}

const RadioInput = (props: RadioInputProps) => {
  const { name, options, ...rest } = props

  const { control } = useFormContext()

  return (
    <Controller<Record<string, string>, string>
      name={name}
      control={control}
      render={({ field: { onChange, value, ref: controllerRef } }) => (
        <div className={styles.radio}>
          {options.map((e, index) => {
            const id = randomCode(10)

            return (
              <div
                className={styles.radio__button}
                key={index}
              >
                <input
                  {...rest}
                  className={styles.radio__input}
                  type='radio'
                  checked={value === e.value}
                  id={id}
                  value={e.value}
                  ref={controllerRef}
                  onChange={() => {
                    onChange(e.value)
                  }}
                />
                <label
                  className={cx(styles.radio__label, 'h4', [
                    { [styles.active]: value === e.value }
                  ])}
                  htmlFor={id}
                >
                  {e.title}
                </label>
              </div>
            )
          })}
        </div>
      )}
    />
  )
}

export default RadioInput
