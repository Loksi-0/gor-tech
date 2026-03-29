import PageLayout from '@/layouts/PageLayout'
import About from '@/widgets/home/About'
import Catalog from '@/widgets/home/Catalog'
import Hero from '@/widgets/home/Hero'

const Home = () => {
  return (
    <PageLayout>
      <Hero />
      <About />
      <Catalog />
    </PageLayout>
  )
}

export default Home
