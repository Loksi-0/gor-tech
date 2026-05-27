'use client'

import styles from './EditableSpecsList.module.scss'
import Button from '../Button'
import Bin from '@/icons/Bin'
import Plus from '@/icons/Plus'
import { useState } from 'react'
import cx from 'clsx'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type Value = { name: string; value: string }

type EditableSpecsListProps = {
  error?: string
  onChange: (data: Value[]) => void
  defaultValue: Value[]
}

const EditableSpecsList = (props: EditableSpecsListProps) => {
  const { error, onChange, defaultValue } = props

  const [value, setValue] = useState(defaultValue)
  const [firstValue, setFirstValue] = useState('')
  const [secondValue, setSecondValue] = useState('')
  const containerRef = useAutoAnimate([error, value], { width: false })

  const append = () => {
    if (!firstValue.trim() || !secondValue.trim()) {
      return
    }

    setValue([...value, { name: firstValue, value: secondValue }])
    onChange([...value, { name: firstValue, value: secondValue }])

    setFirstValue('')
    setSecondValue('')
  }

  return (
    <div
      className={styles.container}
      ref={containerRef}
    >
      <ul className={cx(styles.list, [{ [styles.error]: error }])}>
        {value.map((spec, index) => (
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
              append()
            }}
          >
            <Plus />
          </Button>
        </li>
      </ul>
      {error && <p className={styles.list__error}>{error}</p>}
    </div>
  )
}

export default EditableSpecsList
