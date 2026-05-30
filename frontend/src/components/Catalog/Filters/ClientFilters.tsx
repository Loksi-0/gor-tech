'use client'

import Button from '@/components/Button'
import styles from './Filters.module.scss'
import cx from 'clsx'
import { usePathname, useSearchParams } from 'next/navigation'
import type { Category } from '@/types/entities'
import useSetSearchParams from '@/shared/hooks/useSetSearchParams'

const ClientFilters = ({ categories }: { categories: Category[] }) => {
  const searchParams = useSearchParams()
  const pathname = usePathname()
  const { setSearchParams, clearSearchParams } = useSetSearchParams(
    searchParams,
    pathname
  )

  const currentCategory = searchParams.get('category') || ''

  return (
    <div className={styles.filters}>
      <Button
        className={cx(styles.filters__button, 'subtitle', [
          { [styles.active]: currentCategory === '' }
        ])}
        color='none'
        onClick={() => {
          clearSearchParams()
        }}
      >
        все категории
      </Button>
      {categories.map((c, index) => (
        <Button
          key={index}
          className={cx(styles.filters__button, 'subtitle', [
            { [styles.active]: currentCategory === c.slug }
          ])}
          color='none'
          onClick={() => {
            setSearchParams('category', c.slug)
          }}
        >
          {c.name.toLowerCase()}
        </Button>
      ))}
    </div>
  )
}

export default ClientFilters
