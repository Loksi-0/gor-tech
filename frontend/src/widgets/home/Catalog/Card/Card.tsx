import type { Category } from '@/types/entities'
import styles from './Card.module.scss'

const Card = ({ content }: { content: Category }) => {
  return <h3>{content.name}</h3>
}

export default Card
