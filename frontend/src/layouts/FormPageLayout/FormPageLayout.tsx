import styles from './FormPageLayout.module.scss'

import Header from '@/components/Header'
import type { PropsWithChildren } from 'react'
import cx from 'clsx'

const FormPageLayout = ({ children }: PropsWithChildren) => {
  return (
    <>
      <Header />
      <main className={cx(styles.main, 'container-small')}>{children}</main>
    </>
  )
}

export default FormPageLayout
