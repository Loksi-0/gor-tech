'use client'

import Button from '@/components/Button'
import styles from './User.module.scss'
import useCustomContext from '@/shared/hooks/useCustomContext'
import { MainContext } from '@/app/contexts/MainContext'
import { observer } from 'mobx-react-lite'
import UserSkeleton from './UserSkeleton/UserSkeleton'

const User = observer(() => {
  const { authStore } = useCustomContext(MainContext)

  return (
    <section className={styles.user}>
      <div className={styles.user__body}>
        {authStore.user ? (
          <>
            <div className={styles.user__title}>
              <h1 className='h3'>{authStore.user?.name}</h1>
              <p className={styles.user__type}>
                {authStore.user.type === 'individual' ? 'физлицо' : 'юрлицо'}
              </p>
            </div>
            <div className={styles.user__content}>
              {authStore.user.inn && (
                <p>
                  <span className={styles.user__property}>ИНН</span>&nbsp;
                  {authStore.user.inn}
                </p>
              )}
              <p>
                <span className={styles.user__property}>Email</span>&nbsp;
                {authStore.user.email}
              </p>
              <p>
                <span className={styles.user__property}>Телефон</span>&nbsp;
                {authStore.user.phone}
              </p>
            </div>
          </>
        ) : (
          <UserSkeleton />
        )}
      </div>
      <Button color='filled'>Редактировать профиль</Button>
    </section>
  )
})

export default User
