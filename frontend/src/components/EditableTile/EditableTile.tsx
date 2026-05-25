'use client'

import { useState } from 'react'
import styles from './EditableTile.module.scss'
import cx from 'clsx'

type EditableTileProps = {
  defaultValue: string | number
  onChange: (data: string | number) => void
  options: {
    title: string
    value: string | number
  }[]
  label?: string
}

const EditableTile = (props: EditableTileProps) => {
  const { options, label, defaultValue, onChange } = props

  const [value, setValue] = useState(defaultValue)

  return (
    <div className={styles.radio}>
      {label && <div className={styles.radio__label}>{label}</div>}
      <div className={styles.radio__body}>
        {options.map((e, index) => {
          return (
            <button
              className={cx(styles.radio__button, [
                { [styles.active]: value === e.value }
              ])}
              key={index}
            >
              <input
                className={styles.radio__input}
                type='radio'
                checked={value === e.value}
                value={e.value}
                onChange={() => {
                  setValue(e.value)
                  onChange(e.value)
                }}
              />
              <div>{e.title}</div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default EditableTile
