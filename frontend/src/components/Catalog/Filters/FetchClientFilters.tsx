'use client'

import Skeleton from '@/components/Skeleton'
import styles from './Filters.module.scss'
import { useCategories } from '@/api/query/category/useCategories'
import { Suspense } from 'react'
import ClientFilters from './ClientFilters'

const FetchClientFilters = () => {
  const { data: categories, isLoading, error } = useCategories()

  if (isLoading || !categories) {
    return (
      <div className={styles.filters}>
        <Skeleton
          width={150}
          height={40}
          borderRadius={40}
        />
        <Skeleton
          width={150}
          height={40}
          borderRadius={40}
        />
        <Skeleton
          width={150}
          height={40}
          borderRadius={40}
        />
        <Skeleton
          width={150}
          height={40}
          borderRadius={40}
        />
      </div>
    )
  }

  if (error) {
    return <div className={styles.filters}>не удалось загрузить фильтры</div>
  }

  return (
    <Suspense>
      <ClientFilters categories={categories} />
    </Suspense>
  )
}

export default FetchClientFilters
