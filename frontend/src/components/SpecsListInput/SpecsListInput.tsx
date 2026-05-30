'use client'

import { Controller, useFormContext } from 'react-hook-form'
import styles from './SpecsListInput.module.scss'
import Button from '../Button'
import Bin from '@/icons/Bin'
import Plus from '@/icons/Plus'
import { useState } from 'react'
import cx from 'clsx'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type SpecsListInputProps = {
  name: string
  error?: string
}

type Value = { name: string; value: string }

const SpecsListInput = (props: SpecsListInputProps) => {
  const { name, error } = props

  const { control } = useFormContext()
  const [value, setValue] = useState<undefined | Value[]>()
  const [firstValue, setFirstValue] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const containerRef = useAutoAnimate([error, value], { width: false })

  const append = (
    value: Value[] | undefined,
    onChange: (...a: unknown[]) => void
  ) => {
    if (!firstValue.trim() || !secondValue.trim()) {
      return
    }

    setValue([
      ...(Array.isArray(value) ? value : []),
      { name: firstValue, value: secondValue }
    ])
    onChange([
      ...(Array.isArray(value) ? value : []),
      { name: firstValue, value: secondValue }
    ])

    setFirstValue('')
    setSecondValue('')
  }

  return (
    <Controller<Record<string, Value[] | undefined>, string>
      name={name}
      control={control}
      render={({ field: { onChange, value } }) => (
        <div
          className={styles.container}
          ref={containerRef}
        >
          <ul className={cx(styles.list, [{ [styles.error]: error }])}>
            {value?.map((spec, index) => (
              <li
                className={styles.list__item}
                key={index}
              >
                <div className={styles.list__name}>{spec.name}</div>
                <div className={styles.list__value}>{spec.value}</div>
                <Button
                  className={styles.list__button}
                  color='none'
                  onClick={() => {
                    setValue(value.toSpliced(index, 1))
                    onChange(value.toSpliced(index, 1))
                  }}
                >
                  <Bin />
                </Button>
              </li>
            ))}
            <li className={styles.list__item}>
              <input
                className={styles.list__name}
                placeholder='название'
                value={firstValue}
                onChange={(e) => {
                  setFirstValue(e.target.value)
                }}
              />
              <input
                className={styles.list__value}
                placeholder='значение'
                value={secondValue}
                onChange={(e) => {
                  setSecondValue(e.target.value)
                }}
              />
              <Button
                className={styles.list__button}
                color='none'
                onClick={() => {
                  append(value, onChange)
                }}
              >
                <Plus />
              </Button>
            </li>
          </ul>
          {error && <p className={styles.list__error}>{error}</p>}
        </div>
      )}
    />
  )
}

export default SpecsListInput
