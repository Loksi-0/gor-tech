'use client'

import styles from './Slider.module.scss'
import type { Testimonial as TestimonialType } from '@/types/entities'
import Testimonial from '../Testimonial/Testimonial'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import Navigation from './Navigation/Navigation'
import Pagination from './Pagination/Pagination'
import { useEffect, useState } from 'react'

const Slider = ({ testimonials }: { testimonials: TestimonialType[] }) => {
  const [index, setIndex] = useState(0)
  const [slidesPerView, setSlidesPerView] = useState(3)

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 1024) {
        setSlidesPerView(3)
      } else if (window.innerWidth < 1024 && window.innerWidth > 767) {
        setSlidesPerView(2)
      } else if (window.innerWidth < 767) {
        setSlidesPerView(1)
      }
    }

    window.addEventListener('resize', onResize)

    return () => {
      window.removeEventListener('resize', onResize)
    }
  })

  return (
    <Swiper
      slidesPerView={slidesPerView}
      spaceBetween={20}
      onSlideChange={(s) => {
        setIndex(s.realIndex)
      }}
    >
      <div>
        {testimonials.map((t, index) => {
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
          length={testimonials.length}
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
