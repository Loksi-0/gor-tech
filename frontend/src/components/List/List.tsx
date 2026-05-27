import styles from './List.module.scss'

type ListProps = {
  items: {
    name: string
    value: string | number
  }[]
}

const List = (props: ListProps) => {
  const { items } = props

  return (
    <ul className={styles.list}>
      {items.map((item, index) => (
        <li
          key={index}
          className={styles.list__item}
        >
          <p className={styles.list__name}>{item.name}</p>
          <p className={styles.list__value}>{item.value}</p>
        </li>
      ))}
    </ul>
  )
}

export default List
