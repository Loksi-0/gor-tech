'use client'

import styles from './EditableList.module.scss'
import Button from '../Button'
import Bin from '@/icons/Bin'
import Plus from '@/icons/Plus'
import { useState } from 'react'
import cx from 'clsx'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type EditableListProps = {
  error?: string
  onChange: (data: string[]) => void
  defaultValue: string[]
  placeholder?: string
}

const EditableList = (props: EditableListProps) => {
  const { error, onChange, defaultValue, placeholder } = props

  const [listValue, setListValue] = useState(defaultValue)
  const [inputValue, setInputValue] = useState('')
  const containerRef = useAutoAnimate([error, listValue], { width: false })

  const append = () => {
    if (!inputValue.trim()) {
      return
    }

    setListValue([...listValue, inputValue])
    onChange([...listValue, inputValue])

    setInputValue('')
  }

  return (
    <div
      className={styles.container}
      ref={containerRef}
    >
      <ul className={cx(styles.list, [{ [styles.error]: error }])}>
        {listValue.map((data, index) => (
          <li
            className={styles.list__item}
            key={index}
          >
            <div className={styles.list__name}>{data}</div>
            <Button
              className={styles.list__button}
              color='none'
              onClick={() => {
                setListValue(listValue.toSpliced(index, 1))
                onChange(listValue.toSpliced(index, 1))
              }}
            >
              <Bin />
            </Button>
          </li>
        ))}
        <li className={styles.list__item}>
          <input
            className={styles.list__name}
            placeholder={placeholder || 'название'}
            value={inputValue}
            onChange={(e) => {
              setInputValue(e.target.value)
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

export default EditableList
