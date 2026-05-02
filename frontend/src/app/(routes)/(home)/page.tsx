import PageLayout from '@/layouts/PageLayout'
import About from '@/widgets/home/About'
import Catalog from '@/widgets/home/CategoryCatalog'
import Contacts from '@/widgets/home/Contacts'
import Hero from '@/widgets/home/Hero'
import Testimonials from '@/widgets/home/Testimonials'

export const dynamic = 'force-dynamic'

const Home = () => {
  return (
    <PageLayout
      padding={false}
      container={false}
    >
      <Hero />
      <About />
      <Catalog />
      <Testimonials />
      <Contacts />
    </PageLayout>
  )
}

export default Home
