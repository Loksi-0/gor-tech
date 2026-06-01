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
import { useMemo } from 'react'

export type MergedTariff = Tariff & {
  district: {
    name: string
    region: string
  }
}

const TariffsList = observer(() => {
  const { data: tariffs } = useTariffs()
  const { data: districts } = useDistricts()

  const mergedTariffs = useMemo(() => {
    if (!tariffs || !districts) {
      return
    }

    const districtsMap = new Map(districts.map((d) => [d.id, d]))

    return tariffs
      .map<MergedTariff | undefined>((t) => {
        const district = districtsMap.get(t.districtId)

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
  }, [tariffs, districts])

  const modalTariff = useMemo(() => {
    const mergedTariffsMap =
      mergedTariffs && new Map(mergedTariffs.map((t) => [t.id, t]))

    if (!mergedTariffsMap || !editTariffStore.tariffId) {
      return
    }

    return mergedTariffsMap.get(editTariffStore.tariffId)
  }, [mergedTariffs, editTariffStore])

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
