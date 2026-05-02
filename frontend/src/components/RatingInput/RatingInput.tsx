'use client'

import { Controller, useFormContext } from 'react-hook-form'
import styles from './RatingInput.module.scss'
import Button from '../Button'
import StarFilled from '@/icons/StarFilled'
import StarOutlined from '@/icons/StarOutlined'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import cx from 'clsx'

type RatingInputProps = {
  name: string
  error?: string
  onChange?: () => void
}

const RatingInput = (props: RatingInputProps) => {
  const { name, error, onChange: propsOnChange } = props
  const { control } = useFormContext()
  const ref = useAutoAnimate([error], { width: false })

  return (
    <div
      className={styles.rating}
      ref={ref}
    >
      <Controller<Record<string, number | undefined>, string>
        name={name}
        control={control}
        render={({ field: { value, onChange } }) => (
          <div className={styles.rating__body}>
            {[1, 2, 3, 4, 5].map((star, i) => (
              <Button
                className={cx(styles.rating__button, [
                  { [styles.active]: star <= (value || 0) }
                ])}
                key={i}
                color='none'
                onClick={() => {
                  onChange(star)
                  propsOnChange?.()
                }}
              >
                {star <= (value || 0) ? <StarFilled /> : <StarOutlined />}
              </Button>
            ))}
          </div>
        )}
      />
      {error && <p className={styles.rating__error}>{error}</p>}
    </div>
  )
}

export default RatingInput
