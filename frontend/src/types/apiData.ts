/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import * as validation from '../../../backend/src/validation'
import AuthService from '../../../backend/src/services/auth.service'
import MailService from '../../../backend/src/services/mail.service'
import OrderService from '../../../backend/src/services/order.service'
import ProductService from '../../../backend/src/services/product.service'

type ServiceReturnTypes<T> = {
  [K in keyof T]: T[K] extends (...args: any[]) => any
    ? Awaited<ReturnType<T[K]>>
    : never
}
export type apiResponse = {
  Auth: ServiceReturnTypes<typeof AuthService>
  Mail: ServiceReturnTypes<typeof MailService>
  Order: ServiceReturnTypes<typeof OrderService>
  Product: ServiceReturnTypes<typeof ProductService>
}

export default validation
