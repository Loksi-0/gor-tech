import PageLayout from '@/layouts/PageLayout'
import About from '@/widgets/home/About/About'
import Hero from '@/widgets/home/Hero/Hero'

const Home = () => {
  return (
    <PageLayout>
      <Hero />
      <About />
    </PageLayout>
  )
}

export default Home
