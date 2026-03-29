import { CategoriesService } from '@/api/services'
import styles from './Catalog.module.scss'
import cx from 'clsx'
import Card from './Card/Card'
import catchError from '@/shared/functions/catchError'
import CatalogError from './CatalogError'

const Catalog = catchError(async () => {
  const response = await CategoriesService.getAll()
  const categories = response.data

  return (
    <section className={cx(styles.catalog, 'container')}>
      <h2>Каталог</h2>
      <div>
        {categories.map((c, index) => (
          <Card
            key={index}
            content={c}
          />
        ))}
      </div>
    </section>
  )
}, CatalogError)

export default Catalog
