import type { PropsWithChildren } from 'react'
import styles from './CenteredPageLayout.module.scss'
import cx from 'clsx'

const CenteredPageLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className={cx(styles.main, 'container-small')}>
      <div className={styles.main__inner}>{children}</div>
    </main>
  )
}

export default CenteredPageLayout
