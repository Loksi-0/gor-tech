'use client'

import type { User } from '@/types/entities'
import List from '@/components/List'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import Button from '@/components/Button'
import { useUpdateUserRole } from '@/api/query/user/useUpdateUserRole'

const ManagerCard = ({ manager }: { manager: User }) => {
  const { mutate: updateRole, isPending } = useUpdateUserRole(manager.id)

  return (
    <div className='card'>
      <h3>{manager.name}</h3>
      <List
        items={[
          {
            name: 'Тип',
            value: manager.type === 'individual' ? 'Физлицо' : 'Юрлицо'
          },
          {
            name: 'Email',
            value: manager.email
          },
          {
            name: 'Телефон',
            value: manager.phone
          },
          {
            name: 'Дата создания аккаунта',
            value: formatTimestamp(manager.createdAt)
          }
        ]}
      />
      <Button
        className='align-start'
        color='redPale'
        loading={isPending}
        onClick={() => {
          updateRole('user')
        }}
      >
        Снять с должности менеджера
      </Button>
    </div>
  )
}

export default ManagerCard
