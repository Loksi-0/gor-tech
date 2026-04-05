'use client'

import useCustomContext from '@/shared/hooks/useCustomContext'
import styles from './Authorized.module.scss'
import { observer } from 'mobx-react-lite'
import { MainContext } from '@/app/contexts/MainContext'
import Skeleton from '../Skeleton'
import cx from 'clsx'
import Link from 'next/link'
import { PAGES } from '@/constants'

const Authorized = observer(() => {
  const { authStore } = useCustomContext(MainContext)

  if (!authStore.user) {
    return (
      <div className={cx(styles.authorized, styles.loading)}>
        <Skeleton
          width={150}
          height={25}
        />
        <Skeleton
          width={80}
          height={20}
        />
      </div>
    )
  }

  return (
    <Link
      href={PAGES.ACCOUNT}
      className={styles.authorized}
    >
      <p className={styles.authorized__name}>{authStore.user.name}</p>
      <p className={cx(styles.authorized__email, 'subtitle')}>
        {authStore.user.email}
      </p>
    </Link>
  )
})

export default Authorized
