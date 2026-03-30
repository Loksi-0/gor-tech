import { CategoriesService } from '@/api/services'
import styles from './Catalog.module.scss'
import cx from 'clsx'
import Card from './Card/Card'
import catchError from '@/shared/functions/catchError'
import CatalogError from './Error/CatalogError'

const Catalog = catchError(async () => {
  const response = await CategoriesService.getAll()
  const categories = response.data

  return (
    <section className={styles.catalog}>
      <div className={cx(styles.catalog__inner, 'container')}>
        <h2>Каталог</h2>
        <div className={styles.catalog__body}>
          {categories.map((c, index) => (
            <Card
              key={index}
              content={c}
            />
          ))}
        </div>
      </div>
    </section>
  )
}, CatalogError)

export default Catalog
