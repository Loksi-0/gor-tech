'use client'

import { observer } from 'mobx-react-lite'
import styles from './List.module.scss'
import { citiesStore } from '@/stores/cities.store'

const ClientList = observer(({ cities }: { cities: string[] }) => {
  const filteredCities = cities.filter((c) => citiesStore.compareSearch(c))

  return (
    <div className={styles.list}>
      {filteredCities.map((c, i) => (
        <p key={i}>{c}</p>
      ))}
    </div>
  )
})

export default ClientList
