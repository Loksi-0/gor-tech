import ErrorMessage from '@/components/ErrorMessage'
import styles from './CatalogError.module.scss'
import cx from 'clsx'

const CatalogError = () => {
  return (
    <section className={cx(styles.error, 'container')}>
      <h2>Каталог</h2>
      <ErrorMessage name='каталог' />
    </section>
  )
}

export default CatalogError
