import { CategoriesService } from '@/api/services'
import styles from './Filters.module.scss'
import Button from '@/components/Button'
import cx from 'clsx'
import catchError from '@/shared/functions/catchError'

type Params = {
  category?: string
}

const Filters = catchError(
  async ({ searchParams }: { searchParams: Promise<Params> }) => {
    const categories = await CategoriesService.getAll()
    const params = await searchParams

    const currentCategory = params.category || ''

    return (
      <div className={styles.filters}>
        <Button
          className={cx(styles.filters__button, 'subtitle', [
            { [styles.active]: currentCategory === '' }
          ])}
          color='none'
          navigate='?'
        >
          все категории
        </Button>
        {categories.map((c, index) => (
          <Button
            key={index}
            className={cx(styles.filters__button, 'subtitle', [
              { [styles.active]: currentCategory === c.slug }
            ])}
            color='icon'
            navigate={`?category=${c.slug}`}
          >
            {c.name.toLowerCase()}
          </Button>
        ))}
      </div>
    )
  },
  () => <div className={styles.filters}>не удалось загрузить фильтры</div>
)

export default Filters
