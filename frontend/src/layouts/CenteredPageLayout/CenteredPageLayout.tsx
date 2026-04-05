import type { PropsWithChildren } from 'react'
import styles from './CenteredPageLayout.module.scss'
import cx from 'clsx'
import Button from '@/components/Button'
import ArrowLeft from '@/icons/ArrowLeft'

const CenteredPageLayout = ({ children }: PropsWithChildren) => {
  return (
    <main className={cx(styles.main, 'container-small')}>
      <div className={styles.main__inner}>
        <Button
          className={styles.main__button}
          color='none'
          navigate='back'
        >
          <div className={styles.main__buttonArrow}>
            <ArrowLeft />
          </div>
          Назад
        </Button>
        {children}
      </div>
    </main>
  )
}

export default CenteredPageLayout
