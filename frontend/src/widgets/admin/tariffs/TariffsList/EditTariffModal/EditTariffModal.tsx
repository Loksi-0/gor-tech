'use client'

import EditableNumber from '@/components/EditableNumber'
import type { MergedTariff } from '../TariffsList'
import styles from './EditTariffModal.module.scss'
import { useUpdateTariff } from '@/api/query/tariff/useUpdateTariff'

const EditTariffModal = ({ tariff }: { tariff: MergedTariff }) => {
  const { mutate: update } = useUpdateTariff(tariff.id)

  return (
    <ul className={styles.list}>
      <li className={styles.list__item}>
        <p>Коэффициент</p>
        <EditableNumber
          defaultValue={tariff.coefficient}
          onSubmit={(data) => {
            update({
              coefficient: data
            })
          }}
          min={0}
          float
        />
      </li>
      <li className={styles.list__item}>
        <p>Стоимость доставки</p>
        <EditableNumber
          defaultValue={tariff.deliveryValue}
          onSubmit={(data) => {
            update({
              deliveryValue: data
            })
          }}
          min={0}
        />
      </li>
      <li className={styles.list__item}>
        <p>Доплата за срочность</p>
        <EditableNumber
          defaultValue={tariff.urgentValue}
          onSubmit={(data) => {
            update({
              urgentValue: data
            })
          }}
          min={0}
        />
      </li>
    </ul>
  )
}

export default EditTariffModal
