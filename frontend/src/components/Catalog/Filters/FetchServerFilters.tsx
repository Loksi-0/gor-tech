import { CategoriesService } from '@/api/services'
import styles from './Filters.module.scss'
import catchError from '@/shared/functions/catchError'
import ClientFilters from './ClientFilters'
import { Suspense } from 'react'

const FetchServerFilters = catchError(
  async () => {
    const categories = await CategoriesService.getAll()

    return (
      <Suspense fallback={<div className={styles.filters}>Загрузка...</div>}>
        <ClientFilters categories={categories} />
      </Suspense>
    )
  },
  () => <div className={styles.filters}>не удалось загрузить фильтры</div>
)

export default FetchServerFilters
