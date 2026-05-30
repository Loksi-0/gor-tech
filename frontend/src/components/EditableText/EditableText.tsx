'use client'

import { useEffect, useRef, useState } from 'react'
import styles from './EditableText.module.scss'
import Button from '../Button'
import CheckRounded from '@/icons/CheckRounded'
import Edit from '@/icons/Edit'
import cx from 'clsx'
import { IMaskInput } from 'react-imask'

type EditableTextProps = {
  onSubmit: (d: string) => void | Promise<void>
  defaultValue: string
  className?: string
  mask?: string
}

const EditableText = (props: EditableTextProps) => {
  const { onSubmit, defaultValue, className, mask } = props

  const [value, setValue] = useState(defaultValue)
  const [isEditing, setIsEditing] = useState(false)
  const inputRef = useRef<HTMLInputElement | null>(null)

  const handleSubmit = () => {
    setIsEditing(false)
    if (value !== defaultValue) {
      void onSubmit(value)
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
        {mask ? (
          <IMaskInput
            className={cx(styles.text__input, className)}
            inputRef={inputRef}
            mask={mask}
            value={value}
            onAccept={(val) => {
              setValue(val)
            }}
            onBlur={handleSubmit}
            onKeyUp={(e) => {
              if (e.code === 'Enter') {
                handleSubmit()
              }
              if (e.key === 'Escape') {
                setIsEditing(false)
                setValue(defaultValue)
              }
            }}
          />
        ) : (
          <input
            ref={inputRef}
            className={cx(styles.text__input, className)}
            value={value}
            onChange={(e) => {
              setValue(e.target.value)
            }}
            onBlur={handleSubmit}
            onKeyUp={(e) => {
              if (e.code === 'Enter') {
                handleSubmit()
              }
              if (e.key === 'Escape') {
                setIsEditing(false)
                setValue(defaultValue)
              }
            }}
          />
        )}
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
        {value}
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

export default EditableText
