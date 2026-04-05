import { useId, type Dispatch, type SetStateAction } from 'react'
import styles from './RadioInput.module.scss'
import cx from 'clsx'

type RadioInputProps = {
  setValue: Dispatch<SetStateAction<string>>
  value: string
  options: {
    title: string
    value: string
  }[]
}

const RadioInput = (props: RadioInputProps) => {
  const { options, value, setValue } = props

  return (
    <div className={styles.radio}>
      {options.map((e, index) => {
        const id = useId()

        return (
          <div
            className={styles.radio__button}
            key={index}
          >
            <input
              className={styles.radio__input}
              type='radio'
              id={id}
              value={e.value}
              checked={value === e.value}
              onChange={(e) => {
                setValue(e.target.value)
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
  )
}

export default RadioInput
