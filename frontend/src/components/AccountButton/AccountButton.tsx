'use client'

import styles from './AccountButton.module.scss'
import { observer } from 'mobx-react-lite'
import Skeleton from '../Skeleton'
import cx from 'clsx'
import Link from 'next/link'
import { PAGES } from '@/constants'
import { useMe } from '@/api/query/auth/useMe'
import Button from '../Button'

const AccountButton = observer(() => {
  const { data: user, isLoading, error } = useMe()

  if (isLoading) {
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

  if (error || !user) {
    return (
      <Button
        color='filled'
        navigate={PAGES.LOGIN}
        small
      >
        Войти
      </Button>
    )
  }

  return (
    <Link
      href={PAGES.ACCOUNT}
      className={styles.authorized}
    >
      <p className={styles.authorized__name}>{user.name}</p>
      <p className={cx(styles.authorized__email, 'subtitle')}>{user.email}</p>
    </Link>
  )
})

export default AccountButton
