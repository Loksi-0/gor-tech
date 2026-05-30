'use client'

import { useSwiper } from 'swiper/react'
import styles from './Pagination.module.scss'
import cx from 'clsx'

type PaginationProps = {
  index: number
  length: number
  slidesPerView: number
}

const Pagination = (props: PaginationProps) => {
  const { index, length, slidesPerView } = props

  const swiper = useSwiper()

  const paginationLength = length - slidesPerView + 1

  if (paginationLength < 1) {
    return null
  }

  const pagination = new Array(paginationLength).fill('')

  return (
    <div className={styles.pagination}>
      {pagination.map((p, i) => {
        const isActive = i === index
        return (
          <div
            key={i}
            className={cx(styles.pagination__item, {
              [styles.active]: isActive
            })}
            onClick={() => {
              swiper.slideTo(i)
            }}
          ></div>
        )
      })}
    </div>
  )
}

export default Pagination
