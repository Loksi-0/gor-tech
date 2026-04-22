import Button from '@/components/Button'
import styles from './CategoryCard.module.scss'

import type { Category } from '@/types/entities'
import Image from 'next/image'
import { PAGES } from '@/constants'

const CategoryCard = ({ content }: { content: Category }) => {
  return (
    <div className={styles.card}>
      <div className={styles.card__inner}>
        <Image
          className={styles.card__image}
          src={content.image}
          width={250}
          height={150}
          alt=''
          draggable={false}
        />
        <div className={styles.card__body}>
          <h3>{content.name}</h3>
          <Button
            color='filled'
            navigate={`${PAGES.CATALOG}?category=${content.slug}`}
            small
          >
            Посмотреть каталог
          </Button>
        </div>
      </div>
    </div>
  )
}

export default CategoryCard
