/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable no-unused-vars */
import * as validation from '../../../backend/src/validation'
import AuthService from '../../../backend/src/services/auth.service'
import MailService from '../../../backend/src/services/mail.service'
import OrderService from '../../../backend/src/services/order.service'
import ProductService from '../../../backend/src/services/product.service'
import TariffService from '../../../backend/src/services/tariff.service'
import TestimonialService from '../../../backend/src/services/testimonial.service'
import UserService from '../../../backend/src/services/user.service'
import CallService from '../../../backend/src/services/call.service'
import CategoryService from '../../../backend/src/services/category.service'
import CmsService from '../../../backend/src/services/cms.service'
import DistrictService from '../../../backend/src/services/district.service'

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
  Tariff: ServiceReturnTypes<typeof TariffService>
  Testimonial: ServiceReturnTypes<typeof TestimonialService>
  User: ServiceReturnTypes<typeof UserService>
  Call: ServiceReturnTypes<typeof CallService>
  Category: ServiceReturnTypes<typeof CategoryService>
  Cms: ServiceReturnTypes<typeof CmsService>
  District: ServiceReturnTypes<typeof DistrictService>
}

export default validation
