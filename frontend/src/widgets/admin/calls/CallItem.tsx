'use client'

import type { Call } from '@/types/entities'
import List from '@/components/List'
import { formatTimestamp } from '@/shared/functions/formatTimestamp'
import Button from '@/components/Button'
import { useFinishCall } from '@/api/query/call/useFinishCall'

const CallItem = ({ call }: { call: Call }) => {
  const { mutate: finish, isPending } = useFinishCall()

  return (
    <div className='card'>
      <p className='h3'>{call.phone}</p>
      <List
        items={[
          {
            name: 'Дата создания',
            value: formatTimestamp(call.createdAt)
          }
        ]}
      />
      <Button
        className='align-start'
        color='green'
        loading={isPending}
        onClick={() => {
          finish(call.id)
        }}
        animate
      >
        Завершить
      </Button>
    </div>
  )
}

export default CallItem
