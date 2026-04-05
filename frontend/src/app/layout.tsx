import './styles/index.scss'

import type { Metadata } from 'next'
import { Montserrat, Inter } from 'next/font/google'
import cx from 'clsx'
import App from './App'
import { MainProvider } from '@/app/contexts/MainContext'
import AuthStore from '@/api/stores/auth.store'

const montserrat = Montserrat({
  variable: '--font-family-accent',
  subsets: ['latin', 'cyrillic']
})

const inter = Inter({
  variable: '--font-family-base',
  subsets: ['latin', 'latin-ext', 'cyrillic', 'cyrillic-ext']
})

export const metadata: Metadata = {
  title: 'ГорТехАренда',
  description:
    'Надёжная техника, быстрый выезд, прозрачная стоимость и полный контроль заявок в личном кабинете.'
}

const RootLayout = ({
  children
}: Readonly<{
  children: React.ReactNode
}>) => {
  return (
    <html lang='ru'>
      <body className={cx(montserrat.variable, inter.variable)}>
        <MainProvider>
          <App>{children}</App>
        </MainProvider>
      </body>
    </html>
  )
}

export default RootLayout
