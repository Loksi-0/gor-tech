import ErrorMessage from '@/components/ErrorMessage'
import styles from './TestimonialsError.module.scss'
import cx from 'clsx'

const TestimonialsError = () => {
  return (
    <section className={styles.error}>
      <div className={cx(styles.error__inner, 'container')}>
        <h2>Отзывы</h2>
        <ErrorMessage name='отзывы' />
      </div>
    </section>
  )
}

export default TestimonialsError
