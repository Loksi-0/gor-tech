'use client'

import SearchInput from '@/components/SearchInput'
import styles from './Search.module.scss'
import { citiesStore } from '@/stores/cities.store'
import { observer } from 'mobx-react-lite'
import cx from 'clsx'

const Search = observer(() => {
  return (
    <header className={cx(styles.search, 'container')}>
      <h1 className='h2'>Доступные нас. пункты</h1>
      <div className={cx(styles.search__field, 'no-shrink')}>
        <SearchInput
          value={citiesStore.search}
          placeholder='Найти город...'
          onChange={(value) => {
            citiesStore.setCityCearch(value)
          }}
        />
      </div>
    </header>
  )
})

export default Search
