import { forwardRef, useId } from 'react'
import styles from './Checkbox.module.scss'
import cx from 'clsx'

type CheckboxProps = {
  label: string
  error?: string
  required?: boolean
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>((props, ref) => {
  const { label, error, required = false, ...rest } = props
  const id = useId()

  return (
    <div className={styles.checkbox}>
      <input
        {...rest}
        className={cx(styles.checkbox__input, [{ [styles.error]: error }])}
        id={id}
        type='checkbox'
        ref={ref}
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
})

export default Checkbox
