'use client'

import Button from '@/components/Button'
import styles from './User.module.scss'
import { observer } from 'mobx-react-lite'
import UserSkeleton from './UserSkeleton/UserSkeleton'
import { useMe } from '@/api/query/auth/useMe'
import { toast } from 'sonner'
import useMedia from '@/shared/hooks/useMedia'
import { choiceStore } from '@/stores/choice.store'
import { useLogoutCurrent } from '@/api/query/auth/useLogoutCurrent'
import { useLogoutAll } from '@/api/query/auth/useLogoutAll'
import Modal from '@/components/Modal'
import EditModal from './EditModal/EditModal'
import { useState } from 'react'
import { closeModal, openModal } from '@/shared/functions/manageModal'
import { useRouter } from 'next/navigation'
import { PAGES } from '@/constants'

const User = observer(() => {
  const { data: user, error } = useMe()
  const { isMobile, isMobileSmall } = useMedia()
  const { mutate: logoutCurrent } = useLogoutCurrent()
  const { mutate: logoutAll } = useLogoutAll()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const router = useRouter()

  if (!user) {
    return <UserSkeleton />
  }
  if (error) {
    toast.error('Ошибка при загрузке данных пользователя')
    return <UserSkeleton />
  }

  if (user.role !== 'user') {
    router.replace(PAGES.ADMIN)
  }

  return (
    <section className={styles.user}>
      <Modal
        isOpen={isModalOpen}
        title='Редактирование профиля'
        onClose={() => {
          closeModal(setIsModalOpen)
        }}
      >
        <EditModal />
      </Modal>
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
      <div className={styles.user__buttons}>
        <Button
          color='filled'
          onClick={() => {
            openModal(setIsModalOpen)
          }}
        >
          {isMobile || isMobileSmall ? 'Ред. профиль' : 'Редактировать профиль'}
        </Button>
        <Button
          color='outlined'
          onClick={() => {
            choiceStore.ask({
              title: 'Выйти из аккаунта?',
              options: [
                {
                  text: 'Выйти на этом устройстве',
                  onClick: () => {
                    logoutCurrent()
                  },
                  color: 'filled'
                },
                {
                  text: 'Выйти на всех устройствах',
                  onClick: () => {
                    logoutAll()
                  },
                  color: 'outlined'
                }
              ]
            })
          }}
        >
          Выйти из аккаунта
        </Button>
      </div>
    </section>
  )
})

export default User
