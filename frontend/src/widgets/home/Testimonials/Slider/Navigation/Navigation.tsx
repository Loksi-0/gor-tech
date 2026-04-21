'use client'

import Button from '@/components/Button'
import styles from './Navigation.module.scss'
import { useSwiper } from 'swiper/react'
import ArrowLeft from '@/icons/ArrowLeft'
import ArrowRight from '@/icons/ArrowRight'

const Navigation = () => {
  const swiper = useSwiper()

  return (
    <div className={styles.navigation}>
      <Button
        className={styles.navigation__button}
        color='icon'
        onClick={() => swiper.slidePrev()}
      >
        <ArrowLeft />
      </Button>
      <Button
        className={styles.navigation__button}
        color='icon'
        onClick={() => swiper.slideNext()}
      >
        <ArrowRight />
      </Button>
    </div>
  )
}

export default Navigation
