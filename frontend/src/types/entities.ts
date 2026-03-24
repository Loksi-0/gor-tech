import UserDto from '../../../backend/src/dtos/userDto'
import CategoryDto from '../../../backend/src/dtos/CategoryDto'
import OrderDto from '../../../backend/src/dtos/OrderDto'
import ProductDto from '../../../backend/src/dtos/ProductDto'
import TariffDto from '../../../backend/src/dtos/TariffDto'
import TestimonialDto from '../../../backend/src/dtos/TestimonialDto'

export type User = UserDto
export type Category = CategoryDto
export type PlainOrder = ReturnType<typeof OrderDto.plain>
export type PopulatedOrder = ReturnType<typeof OrderDto.populate>
export type Product = ProductDto
export type Tariff = TariffDto
export type Testimonial = TestimonialDto
