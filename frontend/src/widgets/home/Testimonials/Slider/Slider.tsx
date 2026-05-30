'use client'

import styles from './Slider.module.scss'
import type { Testimonial as TestimonialType } from '@/types/entities'
import Testimonial from '../Testimonial/Testimonial'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import Navigation from './Navigation/Navigation'
import Pagination from './Pagination/Pagination'
import { useState } from 'react'
import useMedia from '@/shared/hooks/useMedia'

const Slider = ({ testimonials }: { testimonials: TestimonialType[] }) => {
  const { isMounted, isTabletAbove, isMobileAbove, isMobileSmallAbove } =
    useMedia()
  const [index, setIndex] = useState(0)

  const sortedTestimonials = testimonials.sort((a, b) =>
    a.createdAt > b.createdAt ? -1 : 1
  )

  const slidesPerView = isMounted
    ? isTabletAbove
      ? 3
      : isMobileAbove
        ? 2
        : isMobileSmallAbove
          ? 2
          : 1
    : 1

  return (
    <Swiper
      slidesPerView={slidesPerView}
      spaceBetween={20}
      onSlideChange={(s) => {
        setIndex(s.realIndex)
      }}
    >
      <div>
        {sortedTestimonials.map((t, index) => {
          return (
            <SwiperSlide key={index}>
              <Testimonial content={t} />
            </SwiperSlide>
          )
        })}
      </div>
      <div className={styles.bottom}>
        <Pagination
          index={index}
          length={sortedTestimonials.length}
          slidesPerView={slidesPerView}
        />
        <div className={styles.bottom__navigation}>
          <Navigation />
        </div>
      </div>
    </Swiper>
  )
}

export default Slider
