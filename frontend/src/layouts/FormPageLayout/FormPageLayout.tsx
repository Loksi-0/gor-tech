import styles from './FormPageLayout.module.scss'

import Header from '@/components/Header'
import type { PropsWithChildren } from 'react'
import cx from 'clsx'

type FormPageLayoutProps = PropsWithChildren<{
  client?: boolean
}>

const FormPageLayout = ({ children, client = false }: FormPageLayoutProps) => {
  return (
    <>
      <Header client={client} />
      <main className={cx(styles.main, 'container-small')}>{children}</main>
    </>
  )
}

export default FormPageLayout
