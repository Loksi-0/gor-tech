import { forwardRef, useId } from 'react'
import styles from './Textarea.module.scss'
import cx from 'clsx'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'

type TextareaProps = {
  label: string
  placeholder: string
  error?: string
  required?: boolean
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (props, ref) => {
    const { label, placeholder, error, required = false, ...rest } = props

    const id = useId()
    const inputRef = useAutoAnimate<HTMLDivElement>(error)

    return (
      <div
        className={styles.textarea}
        ref={inputRef}
      >
        <label
          className={cx(styles.textarea__label, [
            { [styles.required]: required }
          ])}
          htmlFor={id}
        >
          {label}
        </label>
        <textarea
          {...rest}
          ref={ref}
          id={id}
          className={cx(styles.textarea__textarea, [
            { [styles.invalid]: error }
          ])}
          placeholder={placeholder}
        />
        {error && <p className={styles.textarea__error}>{error}</p>}
      </div>
    )
  }
)

export default Textarea
