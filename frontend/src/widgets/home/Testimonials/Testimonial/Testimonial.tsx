'use client'

import type { Testimonial as TestimonialType } from '@/types/entities'
import styles from './Testimonial.module.scss'
import StarFilled from '@/icons/StarFilled'
import StarOutlined from '@/icons/StarOutlined'
import getDate from '@/shared/functions/getDate'
import cx from 'clsx'
import { useLayoutEffect, useRef, useState } from 'react'

const Testimonial = ({ content }: { content: TestimonialType }) => {
  const [isExpanded, setIsExpanded] = useState(false)
  const [isOverflow, setIsOverflow] = useState(false)

  const fullStars = new Array(content.rating).fill('')
  const emptyStars = new Array(5 - content.rating).fill('')

  const testimonialRef = useRef<HTMLDivElement | null>(null)

  const toggleExpand = () => {
    if (!testimonialRef.current) {
      return
    }

    const element = testimonialRef.current

    if (isExpanded) {
      element.style.height = '300px'
    } else {
      const scrollHeight = element.scrollHeight
      element.style.height = `${String(scrollHeight)}px`
    }

    setIsExpanded((prev) => !prev)
  }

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
      onClick={toggleExpand}
    >
      <div className={styles.testimonial__rating}>
        {fullStars.map((e, index) => {
          return <StarFilled key={index} />
        })}
        {emptyStars.map((e, index) => {
          return <StarOutlined key={index} />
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
