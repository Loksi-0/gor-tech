import Footer from '@/components/Footer'
import Header from '@/components/Header'
import type { PropsWithChildren } from 'react'
import cx from 'clsx'
import styles from './PageLayout.module.scss'

type PageLayoutProps = PropsWithChildren<{
  padding?: boolean
  container?: boolean
}>

const PageLayout = (props: PageLayoutProps) => {
  const { children, padding = true, container = true } = props

  return (
    <>
      <Header />
      <main
        className={cx([
          {
            [styles.padding]: padding,
            ['container']: container,
            [styles.container]: container
          }
        ])}
      >
        {children}
      </main>
      <Footer />
    </>
  )
}

export default PageLayout
