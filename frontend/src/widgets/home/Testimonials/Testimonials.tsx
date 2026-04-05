import styles from './Testimonials.module.scss'

import cx from 'clsx'
import Button from '@/components/Button'
import Plus from '@/icons/Plus'
import { TestimonialsService } from '@/api/services'
import Slider from './Slider/Slider'
import catchError from '@/shared/functions/catchError'
import TestimonialsError from '@/widgets/home/Testimonials/Error/TestimonialsError'

const Testimonials = catchError(async () => {
  const response = await TestimonialsService.getAll()
  const testimonials = response.data

  return (
    <section
      className={styles.testimonials}
      id='testimonials'
    >
      <div className={cx(styles.testimonials__inner, 'container')}>
        <header className={styles.testimonials__header}>
          <h2 className={styles.testimonials__title}>Отзывы</h2>
          <Button
            color='none'
            className={styles.testimonials__button}
          >
            <Plus />
          </Button>
        </header>
        <Slider testimonials={testimonials} />
      </div>
    </section>
  )
}, TestimonialsError)

export default Testimonials
