'use client'

import Search from '@/icons/Search'
import styles from './SearchList.module.scss'
import React, { useState } from 'react'
import cx from 'clsx'
import Skeleton from '../Skeleton'
import { randomCode } from '@/shared/functions/randomCode'

type SearchListProps<T> = {
  items: T[] | undefined
  placeholder: string
  // eslint-disable-next-line no-unused-vars
  render: (el: T) => React.ReactNode
  searchFields: string[]
}

const SearchList = <T = typeof items,>(props: SearchListProps<T>) => {
  const { items, placeholder, render, searchFields } = props
  const [searchQuery, setSearchQuery] = useState('')

  if (!items) {
    return (
      <div className={styles.search}>
        <header className={styles.search__header}>
          <input
            className={styles.search__input}
            placeholder={placeholder}
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
            }}
          />
          <div className={styles.search__icon}>
            <Search />
          </div>
        </header>
        <div className={styles.search__list}>
          <>
            <Skeleton
              width='100%'
              height={200}
            />
            <Skeleton
              width='100%'
              height={200}
            />
            <Skeleton
              width='100%'
              height={200}
            />
            <Skeleton
              width='100%'
              height={200}
            />
          </>
        </div>
      </div>
    )
  }

  const filteredItems = items.filter((item) => {
    return searchFields.reduce((acc, search) => {
      const query = search.split('.')
      let value = item

      for (const val of query) {
        const newValue = value[val]

        if (typeof newValue !== 'object' || !newValue) {
          value = value[val]
          break
        }

        value = value[val]
      }

      if (!value) {
        return acc || false
      }

      const cleanQuery = searchQuery.toLowerCase().trim().replaceAll('№', '')
      const cleanValue = String(value).toLowerCase()

      return acc || cleanValue.includes(cleanQuery)
    }, false)
  })

  return (
    <div className={styles.search}>
      <header className={styles.search__header}>
        <input
          className={styles.search__input}
          placeholder={placeholder}
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value)
          }}
        />
        <div className={styles.search__icon}>
          <Search />
        </div>
      </header>
      <div
        className={cx(styles.search__list, [
          { [styles.empty]: !filteredItems[0] }
        ])}
      >
        {filteredItems.map((item) => (
          <React.Fragment key={randomCode(6)}>{render(item)}</React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default SearchList
