'use client'

import type { Testimonial as TestimonialType } from '@/types/entities'
import styles from './Testimonial.module.scss'
import StarFilled from '@/icons/StarFilled'
import StarOutlined from '@/icons/StarOutlined'
import getDate from '@/shared/functions/getDate'
import cx from 'clsx'
import { useLayoutEffect, useRef, useState } from 'react'
import useAnimate from '@/shared/hooks/useAnimate'

const Testimonial = ({ content }: { content: TestimonialType }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflow, setIsOverflow] = useState(false)

  const fullStars = new Array(content.rating).fill('')
  const emptyStars = new Array(5 - content.rating).fill('')

  const testimonialRef = useRef<HTMLDivElement | null>(null)
  const { expand } = useAnimate(testimonialRef)

  useLayoutEffect(() => {
    if (!testimonialRef.current) {
      return
    }

    if (
      testimonialRef.current.scrollHeight > testimonialRef.current.clientHeight
    ) {
      setIsOverflow(true)
    }
  }, [])

  return (
    <div
      className={cx(styles.testimonial, {
        [styles.overflow]: isOverflow
      })}
      ref={testimonialRef}
      onClick={() => {
        expand(isExpanded, setIsExpanded)
      }}
    >
      <div className={styles.testimonial__rating}>
        {fullStars.map((e, index) => {
          return (
            <div
              key={index}
              className={styles.testimonial__star}
            >
              <StarFilled />
            </div>
          )
        })}
        {emptyStars.map((e, index) => {
          return (
            <div
              key={index}
              className={styles.testimonial__star}
            >
              <StarOutlined />
            </div>
          )
        })}
      </div>
      <header className={styles.testimonial__header}>
        <p className={styles.testimonial__name}>{content.name}</p>
        <p className={cx(styles.testimonial__date, 'subtitle')}>
          {getDate(content.createdAt).toLocaleDateString('ru-RU')}
        </p>
      </header>
      <p>{content.content}</p>
      <div
        className={cx(styles.testimonial__fade, {
          [styles.expanded]: isExpanded
        })}
      ></div>
    </div>
  )
}

export default Testimonial
