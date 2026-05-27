'use client'

import List from '@/components/List'
import type { MergedTariff } from './TariffsList'
import { formatPrice } from '@/shared/functions/formatPrice'
import Button from '@/components/Button'
import { observer } from 'mobx-react-lite'
import { editTariffStore } from '@/stores/editTariff.store'

const TariffItem = observer(({ tariff }: { tariff: MergedTariff }) => {
  return (
    <div
      className='card'
      data-js-id={tariff.id}
    >
      <h4>{tariff.district.name}</h4>
      <List
        items={[
          { name: 'Коэффициент', value: tariff.coefficient },
          {
            name: 'Стоимость доставки',
            value: formatPrice(tariff.deliveryValue)
          },
          {
            name: 'Доплата за срочность',
            value: formatPrice(tariff.urgentValue)
          }
        ]}
      />
      <Button
        className='align-start'
        color='filled'
        onClick={() => {
          editTariffStore.open(tariff.id)
        }}
      >
        Изменить
      </Button>
    </div>
  )
})

export default TariffItem
