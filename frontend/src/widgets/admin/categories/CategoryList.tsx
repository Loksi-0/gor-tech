'use client'

import CategoryCard from '@/components/CategoryCard'
import { useCategories } from '@/api/query/category/useCategories'
import Skeleton from '@/components/Skeleton'
import GridPageLayout from '@/layouts/GridPageLayout'
import CreateCategoryModal from './CreateCategoryModal/CreateCategoryModal'

const CategoryList = () => {
  const { data: categories } = useCategories()

  return (
    <GridPageLayout
      buttonText='Создать новую категорию'
      modalTitle='Создание категории'
      modal={CreateCategoryModal}
    >
      {categories ? (
        categories.map((c, i) => (
          <CategoryCard
            key={i}
            editable
            content={c}
          />
        ))
      ) : (
        <>
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
          <Skeleton
            width='100%'
            height={500}
          />
        </>
      )}
    </GridPageLayout>
  )
}

export default CategoryList
