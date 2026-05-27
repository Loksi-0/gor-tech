'use client'

import Button from '@/components/Button'
import List from '@/components/List'
import Map from '@/components/Map'
import MapDistricts from '@/components/MapDistricts'
import { useElementScroll } from '@/shared/hooks/useElementScroll'
import styles from './TariffsMap.module.scss'
import { formatPrice } from '@/shared/functions/formatPrice'

const TariffsMap = () => {
  const { scrollTo } = useElementScroll()

  return (
    <Map>
      <MapDistricts
        popupRender={(t, d) => (
          <div className={styles.popup}>
            <h5>{d.name}</h5>
            <List
              items={[
                { name: 'Коэффициент', value: t.coefficient },
                {
                  name: 'Стоимость доставки',
                  value: formatPrice(t.deliveryValue)
                },
                {
                  name: 'Доплата за срочность',
                  value: formatPrice(t.urgentValue)
                }
              ]}
            />
            <Button
              color='filled'
              onClick={() => {
                scrollTo(t.id)
              }}
              small
            >
              Подробнее
            </Button>
          </div>
        )}
      />
    </Map>
  )
}

export default TariffsMap
