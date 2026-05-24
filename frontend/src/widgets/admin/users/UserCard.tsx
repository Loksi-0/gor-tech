'use client'

import type { User } from '@/types/entities'
import List from '@/components/List'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import Button from '@/components/Button'
import { useUpdateUserRole } from '@/api/query/user/useUpdateUserRole'

const UserCard = ({ user }: { user: User }) => {
  const { mutate: updateRole, isPending } = useUpdateUserRole(user.id)

  return (
    <div className='card'>
      <h3>{user.name}</h3>
      <List
        items={[
          {
            name: 'Тип',
            value: user.type === 'individual' ? 'Физлицо' : 'Юрлицо'
          },
          {
            name: 'Email',
            value: user.email
          },
          {
            name: 'Телефон',
            value: user.phone
          },
          ...(user.inn
            ? [
                {
                  name: 'ИНН',
                  value: user.inn
                }
              ]
            : []),
          {
            name: 'Дата создания аккаунта',
            value: formatTimestamp(user.createdAt)
          }
        ]}
      />
      <Button
        className='align-start'
        color='green'
        loading={isPending}
        onClick={() => {
          updateRole('manager')
        }}
      >
        Назначить менеджером
      </Button>
    </div>
  )
}

export default UserCard
