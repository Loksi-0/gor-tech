'use client'

import Button from '@/components/Button'
import styles from './Filters.module.scss'
import cx from 'clsx'
import { useSearchParams } from 'next/navigation'
import type { Category } from '@/types/entities'

const ClientFilters = ({ categories }: { categories: Category[] }) => {
  const searchParams = useSearchParams()

  const currentCategory = searchParams.get('category') || ''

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
}

export default ClientFilters
