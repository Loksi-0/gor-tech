'use client'

import { useUsers } from '@/api/query/user/useUsers'
import SearchList from '@/components/SearchList'
import UserCard from './UserCard'

const UsersList = () => {
  const { data: users } = useUsers()

  return (
    <SearchList
      items={users}
      placeholder='Поиск по имени пользователя, почте, ИНН или телефону'
      searchFields={['name', 'phone', 'email', 'inn', 'id']}
      render={(user) => <UserCard user={user} />}
    />
  )
}

export default UsersList
