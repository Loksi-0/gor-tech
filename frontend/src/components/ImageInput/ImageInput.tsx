'use client'

import { Controller, useFormContext } from 'react-hook-form'
import styles from './ImageInput.module.scss'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import cx from 'clsx'
import File from '@/icons/File'
import ImportFile from '@/icons/ImportFile'

type ImageInputProps = {
  label: string
  name: string
  error?: string
}

type ImageValue = {
  image: File
  imageName: string
}

const ImageInput = (props: ImageInputProps) => {
  const { error, label, name } = props

  const { control } = useFormContext()
  const containerRef = useAutoAnimate([error], { width: false })

  return (
    <Controller<Record<string, ImageValue | undefined>, string>
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <div
          className={styles.input}
          ref={containerRef}
        >
          <label
            className={cx(styles.input__label, [{ [styles.invalid]: error }])}
          >
            <input
              accept='image/*'
              title=''
              type='file'
              className={styles.input__input}
              onChange={(e) => {
                onChange({
                  image: e.target.files?.[0],
                  imageName: e.target.files?.[0]?.name
                })
              }}
            />
            <div className={styles.input__icon}>
              {value?.imageName ? <File /> : <ImportFile />}
            </div>
            <span className={styles.input__text}>
              {value?.imageName || label}
            </span>
          </label>
          {error && <p className={styles.input__error}>{error}</p>}
        </div>
      )}
    />
  )
}

export default ImageInput
