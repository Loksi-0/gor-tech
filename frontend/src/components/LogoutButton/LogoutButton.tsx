'use client'

import { choiceStore } from '@/stores/choice.store'
import Button from '../Button'
import { useLogoutCurrent } from '@/api/query/auth/useLogoutCurrent'
import { useLogoutAll } from '@/api/query/auth/useLogoutAll'
import type { ComponentProps, PropsWithChildren } from 'react'

type LogoutButtonProps = PropsWithChildren<ComponentProps<typeof Button>>

const LogoutButton = (props: LogoutButtonProps) => {
  const { children, ...rest } = props

  const { mutate: logoutCurrent } = useLogoutCurrent()
  const { mutate: logoutAll } = useLogoutAll()

  return (
    <Button
      {...rest}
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
      {children}
    </Button>
  )
}

export default LogoutButton
