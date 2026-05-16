'use client'

import Button from '@/components/Button'
import styles from './TypeTile.module.scss'
import { useMe } from '@/api/query/auth/useMe'
import cx from 'clsx'
import { useUpdateUser } from '@/api/query/user/useUpdateUser'
import { useState } from 'react'
import Modal from '@/components/Modal'
import { askFieldStore } from '@/stores/askField.store'
import { stringSchema } from '@/validation/zod-types/stringSchema'

const TypeTile = () => {
  const { data: user } = useMe()
  const { mutate: update } = useUpdateUser()
  const [type, setType] = useState<'individual' | 'legal' | undefined>(
    user?.type
  )

  if (!user) {
    return null
  }

  const onLegal = async () => {
    try {
      if (user.inn) {
        setType('legal')
        update({ type: 'legal' })
        return
      }

      const inn = await askFieldStore.askField({
        title: 'Укажите ИНН',
        label: 'ИНН',
        placeholder: '10 цифр',
        buttonText: 'Ввести ИНН',
        schema: stringSchema('Введите ИНН').length(
          10,
          'ИНН должен быть длиной 10 цифр'
        )
      })

      setType('legal')
      update({ type: 'legal', inn })
    } catch {}
  }

  return (
    <div className={styles.tile}>
      <Button
        color='none'
        className={cx(styles.tile__button, [
          { [styles.active]: type === 'individual' }
        ])}
        onClick={() => {
          setType('individual')
          update({ type: 'individual' })
        }}
      >
        Физлицо
      </Button>
      <Button
        color='none'
        className={cx(styles.tile__button, [
          { [styles.active]: type === 'legal' }
        ])}
        onClick={onLegal}
      >
        Юрлицо
      </Button>
    </div>
  )
}

export default TypeTile
