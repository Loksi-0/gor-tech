/* eslint-disable no-unused-vars */
import { AxiosError } from 'axios'
import type { ErrorCode } from '../../../../backend/shared/constants/errorCodes'

const messages: Record<ErrorCode, string> = {
  REQUEST_TIMEOUT: 'Не удалось дождаться ответа',
  REQUEST_TOO_MANY_REQUESTS: 'Слишком много запросов. Попробуйте позже',
  REQUEST_BAD_REQUEST: 'Неверно указаны данные',

  SESSION_EXPIRED: 'Сессия истекла. Авторизуйтесь снова',

  ACCESS_USER_DENIED: 'Данное действие не могут делать пользователи',
  ACCESS_ADMIN_ONLY: 'Данное действие может делать только админ',

  AUTH_CODE_INVALID: 'Неверный код',
  AUTH_ALREADY_EXISTS: 'Аккаунт с такими данными уже существует',
  AUTH_WRONG_PASSWORD: 'Неверный пароль',

  USER_NOT_FOUND: 'Пользователь не найден',
  USER_MANAGER_NOT_FOUND: 'Менеджер не найден',

  CATEGORY_NOT_FOUND: 'Категория не найдена',
  CATEGORY_ALREADY_EXISTS: 'Такая категория уже существует',

  PRODUCT_NOT_FOUND: 'Товар не найден',
  PRODUCT_UNAVAILABLE: 'Товар сейчас недоступен',
  PRODUCT_ALREADY_EXISTS: 'Такой товар уже существует',

  TARIFF_NOT_FOUND: 'Тариф не найден',
  TESTIMONIAL_NOT_FOUND: 'Отзыв не найден',

  ORDER_NOT_FOUND: 'Заказ не найден',
  ORDER_WRONG_STATUS_SEQUENCE:
    'Неправильная последовательность изменения статусов',
  ORDER_STATUS_FORBIDDEN: 'Данные статусы обновляются через другие методы',
  ORDER_UNSUPPORTED_AREA: 'Мы пока что не работаем в этом районе',
  ORDER_TARIFF_NOT_FOUND: 'Тариф заказа не найден',
  ORDER_RETURNING_PRODUCT_DOES_NOT_EXIST:
    'Невозможно выполнить возврат техники, так как возвращаемая техника не найдена',
  ORDER_INTERNAL_ERROR: 'Не удалось создать заказ',

  SERVER_INTERNAL_ERROR: 'Непредвиденная ошибка'
}

type UseApiErrorProps = {
  onValidationError: (errors: ZodFlattenError) => void
  onLogicError: (error: string) => void
  onInternalError: () => void
}

const useApiError = (props: UseApiErrorProps) => {
  const { onValidationError, onInternalError, onLogicError } = props

  const defineMessage = (code: ErrorCode) => {
    const mess = messages[code]
    return mess
  }

  const catchApiError = (e: unknown) => {
    if (e instanceof AxiosError && e.response) {
      if (e.status === 422) {
        const data = e.response.data as ZodFlattenError

        onValidationError(data)
      } else if (e.status === 500) {
        onInternalError()
      } else {
        const data = e.response.data as ApiError
        const message = defineMessage(data.code)

        onLogicError(message)
      }
    } else {
      onInternalError()
    }
  }

  return catchApiError
}

export default useApiError
