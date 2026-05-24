'use client'

import { useActiveCalls } from '@/api/query/call/useActiveCalls'
import SearchList from '@/components/SearchList'
import { observer } from 'mobx-react-lite'
import CallItem from './CallItem'

const CallsList = observer(() => {
  const { data: calls } = useActiveCalls()

  return (
    <SearchList
      items={calls}
      placeholder='Поиск по номеру телефона'
      searchFields={['phone', 'id']}
      render={(call) => <CallItem call={call} />}
    />
  )
})

export default CallsList
