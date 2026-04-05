import type validation from '@/types/apiData'

type ValidateLoginReturn = {
  success: boolean
}

const useValidate = () => {
  const validateLogin = (
    data: validation.AuthSchema.Login
  ): ValidateLoginReturn => {
    const { email, password } = data

    const errors = []
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

    if (!email) {
      errors.push({
        field: 'EMAIL',
        code: 'VALIDATION_EMAIL_EMPTY',
        message: 'Введите email'
      })
    }
    if (!password) {
      errors.push({
        field: 'PASSWORD',
        code: 'VALIDATION_PASSWORD_EMPTY',
        message: 'Введите пароль'
      })
    }
    if (!emailRegex.test(email)) {
      errors.push({
        field: 'EMAIL',
        code: 'VALIDATION_EMAIL_INVALID',
        message: 'Неверный формат почты'
      })
    }
    if (password.length < 6) {
      errors.push({
        field: 'PASSWORD',
        code: 'VALIDATION_PASSWORD_TOO_SHORT',
        message: 'Пароль слишком короткий. Длина пароля от 6 символов'
      })
    }

    return {
      success: true
    }
  }

  return {
    validateLogin
  }
}

export default useValidate
