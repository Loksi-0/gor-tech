'use client'

import Button from '@/components/Button'
import styles from './User.module.scss'
import { observer } from 'mobx-react-lite'
import UserSkeleton from './UserSkeleton/UserSkeleton'
import { useMe } from '@/api/query/auth/useMe'
import { toast } from 'sonner'
import useMedia from '@/shared/hooks/useMedia'

const User = observer(() => {
  const { data: user, isLoading, error } = useMe()
  const { isMobile, isMobileSmall } = useMedia()

  if (isLoading || !user) {
    return <UserSkeleton />
  }
  if (error) {
    toast.error('Ошибка при загрузке данных пользователя')
    return <UserSkeleton />
  }

  return (
    <section className={styles.user}>
      <div className={styles.user__body}>
        <div className={styles.user__title}>
          <h1 className='h3'>{user.name}</h1>
          <p className={styles.user__type}>
            {user.type === 'individual' ? 'физлицо' : 'юрлицо'}
          </p>
        </div>
        <div className={styles.user__content}>
          {user.inn && (
            <p>
              <span className={styles.user__property}>ИНН</span>&nbsp;
              {user.inn}
            </p>
          )}
          <p>
            <span className={styles.user__property}>Email</span>&nbsp;
            {user.email}
          </p>
          <p>
            <span className={styles.user__property}>Телефон</span>&nbsp;
            {user.phone}
          </p>
        </div>
      </div>
      <Button color='filled'>
        {isMobile || isMobileSmall ? 'Ред. профиль' : 'Редактировать профиль'}
      </Button>
    </section>
  )
})

export default User
