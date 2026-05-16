'use client'

import { useForm } from 'react-hook-form'
import styles from './ChangePasswordModal.module.scss'
import { zodResolver } from '@hookform/resolvers/zod'
import PasswordInput from '@/components/PasswordInput'
import Button from '@/components/Button'
import { useChangePassword } from '@/api/query/auth/useChangePassword'
import { AuthSchema } from '@/validation'
import { toast } from 'sonner'

const ChangePasswordModal = ({ onSuccess }: { onSuccess?: () => void }) => {
  const { mutate: changePassword, isPending, error } = useChangePassword()
  const {
    register,
    formState: { errors },
    handleSubmit
  } = useForm({
    resolver: zodResolver(AuthSchema.ResetPasswordSchema)
  })

  return (
    <form
      className={styles.form}
      onSubmit={(e) => {
        void handleSubmit((data) => {
          changePassword(data, {
            onSuccess: () => {
              toast.success('Пароль успешно изменен')
              onSuccess?.()
            }
          })
        })(e)
      }}
    >
      <PasswordInput
        {...register('password')}
        placeholder='Пароль'
        label='Новый пароль'
        error={errors.password?.message}
      />
      <p className={styles.form__disclaimer}>
        При смене пароля вы выйдете на всех устройствах, кроме этого
      </p>
      {error && <p className={styles.form__error}>{error.message}</p>}
      <Button
        className={styles.form__button}
        color='filled'
        type='submit'
        loading={isPending}
      >
        Сменить пароль
      </Button>
    </form>
  )
}

export default ChangePasswordModal
