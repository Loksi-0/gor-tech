'use client'

import SearchList from '@/components/SearchList'
import ManagerCard from './ManagerCard'
import { useManagers } from '@/api/query/user/useManagers'

const ManagersList = () => {
  const { data: managers } = useManagers()

  return (
    <SearchList
      items={managers}
      placeholder='Поиск по имени менеджера, почте или телефону'
      searchFields={['name', 'phone', 'email', 'inn', 'id']}
      render={(manager) => <ManagerCard manager={manager} />}
    />
  )
}

export default ManagersList
