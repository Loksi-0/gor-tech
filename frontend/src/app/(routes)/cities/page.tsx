import PageLayout from '@/layouts/PageLayout'
import List from '@/widgets/cities/List'
import Search from '@/widgets/cities/Search'

export const revalidate = 1800

const Cities = () => {
  return (
    <PageLayout>
      <Search />
      <List />
    </PageLayout>
  )
}

export default Cities
