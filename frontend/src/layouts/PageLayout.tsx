import Footer from '@/components/Footer/Footer'
import Header from '@/components/Header/Header'
import type { PropsWithChildren } from 'react'

const PageLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Header />
      <main>{children}</main>
      <Footer />
    </>
  )
}

export default PageLayout
