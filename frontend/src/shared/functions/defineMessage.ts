import type { ErrorCode } from '../../../../backend/shared/constants/errorCodes'

const apiMessages: Record<ErrorCode, string> = {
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
  ORDER_UNSUPPORTED_AREA:
    'Мы пока что не работаем в этом районе. Пожалуйста, выберите другую локацию',
  ORDER_TARIFF_NOT_FOUND: 'Тариф заказа не найден',
  ORDER_RETURNING_PRODUCT_DOES_NOT_EXIST:
    'Невозможно выполнить возврат техники, так как возвращаемая техника не найдена',
  ORDER_CANCEL_INTERNAL_ERROR: 'Не удалось отменить заказ',
  ORDER_CREATE_INTERNAL_ERROR: 'Не удалось создать заказ',
  ORDER_FINISH_INTERNAL_ERROR: 'Не удалось закрыть заказ',
  ORDER_INTERNAL_ERROR: 'Не удалось выполнить действие с заказом',

  CALL_NOT_FOUND: 'Звонок не найден',
  CMS_DOCUMENT_NOT_FOUND: 'Не удалось загрузить данные',
  CMS_CONTENT_NOT_FOUND: 'Не удалось загрузить данные',
  CMS_WRONG_TYPE: 'Не удалось загрузить данные',

  SERVER_INTERNAL_ERROR: 'Непредвиденная ошибка'
}

const axiosMessages: Record<string, string> = {
  ERR_FR_TOO_MANY_REDIRECTS: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_BAD_OPTION_VALUE: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_BAD_OPTION: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_NETWORK: 'Проблемы с соединением. Проверьте доступ к интернету',
  ERR_DEPRECATED: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_BAD_RESPONSE: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_BAD_REQUEST: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_NOT_SUPPORT: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_INVALID_URL: apiMessages.SERVER_INTERNAL_ERROR,
  ERR_CANCELED: 'Запрос был прерван',
  ECONNABORTED: 'Не удалось дождаться ответа от сервера',
  ETIMEDOUT: 'Не удалось дождаться ответа от сервера'
}

export const defineApiMessage = (code: ErrorCode): string => {
  const message = apiMessages[code] || apiMessages.SERVER_INTERNAL_ERROR
  return message
}

export const defineAxiosMessage = (code: string): string => {
  const message = axiosMessages[code] || apiMessages.SERVER_INTERNAL_ERROR
  return message
}
