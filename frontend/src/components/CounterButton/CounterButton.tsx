import styles from './CounterButton.module.scss'
import cx from 'clsx'
import Button from '../Button'
import Minus from '@/icons/Minus'
import Plus from '@/icons/Plus'

type CounterButtonProps = {
  color: 'filled' | 'outlined'
  count: number
  onIncrease: () => void
  onDecrease: () => void
}

const CounterButton = (props: CounterButtonProps) => {
  const { color, count, onIncrease, onDecrease } = props

  return (
    <div className={cx(styles.button, styles[color])}>
      <Button
        className={styles.button__button}
        color='icon'
        onClick={onDecrease}
      >
        <Minus />
      </Button>
      <p className={styles.button__counter}>{count}</p>
      <Button
        className={styles.button__button}
        color='icon'
        onClick={onIncrease}
      >
        <Plus />
      </Button>
    </div>
  )
}

export default CounterButton
