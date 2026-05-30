import styles from './Testimonials.module.scss'

import cx from 'clsx'
import { TestimonialsService } from '@/api/services'
import Slider from './Slider/Slider'
import catchError from '@/shared/functions/catchError'
import TestimonialsError from '@/widgets/home/Testimonials/Error/TestimonialsError'
import TestimonalsModal from './Modal/TestimonialsModal'

const Testimonials = catchError(async () => {
  const testimonials = await TestimonialsService.getAll()

  return (
    <section
      className={styles.testimonials}
      id='testimonials'
    >
      <div className={cx(styles.testimonials__inner, 'container')}>
        <header className={styles.testimonials__header}>
          <h2 className={styles.testimonials__title}>Отзывы</h2>
          <TestimonalsModal />
        </header>
        {testimonials[0] ? (
          <Slider testimonials={testimonials} />
        ) : (
          <div className={styles.testimonials__empty}>Отзывов пока нет</div>
        )}
      </div>
    </section>
  )
}, TestimonialsError)

export default Testimonials
