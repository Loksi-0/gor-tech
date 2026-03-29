import styles from './Catalog.module.scss'
import cx from 'clsx'

const CatalogError = () => {
  return (
    <section className={cx(styles.catalog, 'container')}>
      <h2>Каталог</h2>
    </section>
  )
}

export default CatalogError
