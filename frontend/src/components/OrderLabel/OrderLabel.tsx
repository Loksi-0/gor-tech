import type { PlainOrder } from '@/types/entities'
import styles from './OrderLabel.module.scss'
import cx from 'clsx'
import { defineLabelName } from '@/shared/functions/defineLabelName'

type OrderLabelProps = {
  status: PlainOrder['status'] | null
}

const OrderLabel = (props: OrderLabelProps) => {
  const { status } = props

  if (!status) {
    return null
  }

  return (
    <div className={styles.label}>
      <div className={cx(styles.label__color, styles[status])}></div>
      <p className='subtitle'>{defineLabelName(status)}</p>
    </div>
  )
}

export default OrderLabel
