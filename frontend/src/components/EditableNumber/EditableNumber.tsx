'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './EditableNumber.module.scss'
import Button from '../Button'
import CheckRounded from '@/icons/CheckRounded'
import Edit from '@/icons/Edit'
import cx from 'clsx'

type EditableNumberProps = {
  onSubmit: (d: number) => void | Promise<void>
  defaultValue: number
  className?: string
  min?: number
  max?: number
  float?: boolean
}

const EditableNumber = (props: EditableNumberProps) => {
  const { onSubmit, defaultValue, className, min, max, float = false } = props

  const [value, setValue] = useState(String(defaultValue))
  const [isEditing, setIsEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleSubmit = () => {
    setIsEditing(false)
    if (value !== String(defaultValue)) {
      void onSubmit(Number(value))
    }
  }

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
    }
  }, [isEditing])

  if (isEditing) {
    return (
      <div className={styles.text}>
        <input
          type='number'
          ref={inputRef}
          inputMode={float ? 'decimal' : 'numeric'}
          className={cx(styles.text__input, className)}
          value={value}
          onChange={(e) => {
            const val = e.target.value

            if (!/^[0-9]*$/.test(val) && !float) {
              return
            }

            const intVal = Number(val)
            if (
              (typeof max === 'number' && intVal > max) ||
              (typeof min === 'number' && intVal < min)
            ) {
              return
            }

            setValue(e.target.value)
          }}
          onBlur={handleSubmit}
          onKeyUp={(e) => {
            if (e.code === 'Enter') {
              handleSubmit()
            }
            if (e.key === 'Escape') {
              setIsEditing(false)
              setValue(String(defaultValue))
            }
          }}
        />
        <Button
          color='none'
          onClick={handleSubmit}
          className={styles.text__confirm}
        >
          <CheckRounded />
        </Button>
      </div>
    )
  }

  return (
    <div className={styles.text}>
      <div
        className={cx(styles.text__value, className)}
        onClick={() => {
          setIsEditing(true)
        }}
      >
        {value || '0'}
      </div>
      <Button
        color='none'
        onClick={() => {
          setIsEditing(true)
        }}
        className={styles.text__button}
      >
        <Edit />
      </Button>
    </div>
  )
}

export default EditableNumber
