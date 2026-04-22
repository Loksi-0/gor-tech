import { CategoriesService } from '@/api/services'
import styles from './CategoryCatalog.module.scss'
import cx from 'clsx'
import CategoryCard from '@/components/CategoryCard'
import catchError from '@/shared/functions/catchError'
import CatalogError from './Error/CatalogError'

const CategoryCatalog = catchError(async () => {
  const categories = await CategoriesService.getAll()

  return (
    <section className={styles.catalog}>
      <div className={cx(styles.catalog__inner, 'container')}>
        <h2>Каталог</h2>
        <div className={styles.catalog__body}>
          {categories.map((c, index) => (
            <CategoryCard
              key={index}
              content={c}
            />
          ))}
        </div>
      </div>
    </section>
  )
}, CatalogError)

export default CategoryCatalog
