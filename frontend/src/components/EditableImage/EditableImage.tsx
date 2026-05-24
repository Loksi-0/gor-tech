'use client'

import styles from './EditableImage.module.scss'
import useAutoAnimate from '@/shared/hooks/useAutoAnimate'
import cx from 'clsx'
import File from '@/icons/File'
import ImportFile from '@/icons/ImportFile'
import { useState } from 'react'
import Image from 'next/image'

type ImageData = { image?: File; imageName?: string }

type EditableImageProps = {
  defaultSrc: string
  label: string
  onChange: (data: ImageData) => void
  error?: string
}

const EditableImage = (props: EditableImageProps) => {
  const { error, label, onChange, defaultSrc } = props

  const [data, setData] = useState<ImageData>({
    image: undefined,
    imageName: undefined
  })
  const containerRef = useAutoAnimate([error], { width: false })

  return (
    <div
      className={styles.input}
      ref={containerRef}
    >
      <label className={cx(styles.input__label, [{ [styles.invalid]: error }])}>
        <Image
          className={styles.input__preview}
          src={defaultSrc}
          width={700}
          height={500}
          alt=''
          draggable={false}
        />
        <div className={styles.input__body}>
          <input
            accept='image/*'
            title=''
            type='file'
            className={styles.input__input}
            onChange={(e) => {
              setData({
                image: e.target.files?.[0],
                imageName: e.target.files?.[0]?.name
              })
              onChange({
                image: e.target.files?.[0],
                imageName: e.target.files?.[0]?.name
              })
            }}
          />
          <div className={styles.input__icon}>
            {data?.imageName ? <File /> : <ImportFile />}
          </div>
          <span className={styles.input__text}>{data?.imageName || label}</span>
        </div>
      </label>
      {error && <p className={styles.input__error}>{error}</p>}
    </div>
  )
}

export default EditableImage
