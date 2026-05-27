'use client'

import { useTariffs } from '@/api/query/tariff/useTariffs'
import SearchList from '@/components/SearchList'
import { useDistricts } from '@/api/query/district/useDistricts'
import type { Tariff } from '@/types/entities'
import TariffItem from './TariffItem'
import { editTariffStore } from '@/stores/editTariff.store'
import Modal from '@/components/Modal'
import EditTariffModal from './EditTariffModal/EditTariffModal'
import { observer } from 'mobx-react-lite'

export type MergedTariff = Tariff & {
  district: {
    name: string
    region: string
  }
}

const TariffsList = observer(() => {
  const { data: tariffs } = useTariffs()
  const { data: districts } = useDistricts()

  const mergedTariffs =
    tariffs && districts
      ? tariffs
          .map<MergedTariff | undefined>((t) => {
            const district = districts.find((d) => d.id === t.districtId)

            if (!district) {
              return
            }

            return {
              ...t,
              district: {
                name: district.name,
                region: district.region
              }
            }
          })
          .filter((t) => !!t)
      : undefined

  const modalTariff = mergedTariffs?.find(
    (t) => t.id === editTariffStore.tariffId
  )

  return (
    <>
      {modalTariff && (
        <Modal
          isOpen={editTariffStore.isModalOpen}
          onClose={editTariffStore.close}
          title='Изменение тарифа'
        >
          <EditTariffModal tariff={modalTariff} />
        </Modal>
      )}
      <SearchList
        items={mergedTariffs}
        searchFields={[
          'district.name',
          'coefficient',
          'deliveryValue',
          'urgentValue'
        ]}
        placeholder='Поиск по названию района, коэффициенту, стоимости доставки и срочности'
        render={(tariff) => <TariffItem tariff={tariff} />}
      />
    </>
  )
})

export default TariffsList
