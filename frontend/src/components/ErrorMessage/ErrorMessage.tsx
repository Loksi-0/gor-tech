'use client'

import { useRouter } from 'next/navigation'
import styles from './ErrorMessage.module.scss'

import Button from '@/components/Button'
import { useTransition } from 'react'

type ErrorMessageProps = {
  name: string
}

const ErrorMessage = (props: ErrorMessageProps) => {
  const { name } = props

  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  const handleRetry = () => {
    startTransition(() => {
      router.refresh()
    })
  }

  return (
    <div className={styles.error}>
      <p>Не удалось загрузить {name.toLowerCase()}</p>
      <Button
        color='roundedLight'
        loading={isPending}
        onClick={handleRetry}
        animate
      >
        Попробовать снова
      </Button>
    </div>
  )
}

export default ErrorMessage
