'use client'

import { observer } from 'mobx-react-lite'
import styles from './AskFieldModal.module.scss'
import { askFieldStore } from '@/stores/askField.store'
import Modal from '../Modal'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import z from 'zod'
import Input from '../Input'
import Button from '../Button'
import { stringSchema } from '@/validation/zod-types/stringSchema'

const AskFieldModal = observer(() => {
  const DataSchema = z.object({
    userInput: askFieldStore.options?.schema || stringSchema('Заполните поле')
  })
  type DataType = z.infer<typeof DataSchema>

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(DataSchema)
  })

  if (!askFieldStore.options) {
    return null
  }

  const { title, placeholder, label, buttonText } = askFieldStore.options

  const onSubmit = (data: DataType) => {
    askFieldStore.submit(data.userInput)
  }

  return (
    <Modal
      title={title}
      onClose={askFieldStore.close}
      isOpen={askFieldStore.isOpen}
    >
      <form
        onSubmit={(e) => {
          void handleSubmit(onSubmit)(e)
        }}
        className={styles.form}
      >
        <Input
          placeholder={placeholder}
          label={label}
          error={errors.userInput?.message}
          {...register('userInput')}
        />
        <Button
          color='filled'
          type='submit'
        >
          {buttonText}
        </Button>
      </form>
    </Modal>
  )
})

export default AskFieldModal
