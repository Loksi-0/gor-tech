import { useId, type Dispatch, type SetStateAction } from 'react'
import styles from './Checkbox.module.scss'
import cx from 'clsx'

type CheckboxProps = {
  label: string
  setValue: Dispatch<SetStateAction<boolean>>
  invalid: boolean
  required?: boolean
}

const Checkbox = (props: CheckboxProps) => {
  const { label, setValue, invalid, required = false } = props
  const id = useId()

  return (
    <div className={styles.checkbox}>
      <input
        className={cx(styles.checkbox__input, [{ [styles.invalid]: invalid }])}
        id={id}
        onChange={() => {
          setValue((prev) => !prev)
        }}
        type='checkbox'
        required={required}
      ></input>
      <label
        className={cx(styles.checkbox__label, [
          { [styles.required]: required }
        ])}
        htmlFor={id}
      >
        {label}
      </label>
    </div>
  )
}

export default Checkbox
