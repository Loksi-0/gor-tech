import UserDto from '../../../backend/src/dtos/userDto'
import CategoryDto from '../../../backend/src/dtos/categoryDto'
import OrderDto from '../../../backend/src/dtos/orderDto'
import ProductDto from '../../../backend/src/dtos/productDto'
import TariffDto from '../../../backend/src/dtos/tariffDto'
import TestimonialDto from '../../../backend/src/dtos/testimonialDto'
import CallDto from '../../../backend/src/dtos/callDto'
import DistrictDto from '../../../backend/src/dtos/districtDto'
import CmsDto from '../../../backend/src/dtos/cmsDto'

export type User = UserDto
export type Category = CategoryDto
export type PlainOrder = ReturnType<typeof OrderDto.plain>
export type PopulatedOrder = Awaited<ReturnType<typeof OrderDto.populate>>
export type Product = ProductDto
export type Tariff = TariffDto
export type Testimonial = TestimonialDto
export type Call = CallDto
export type District = DistrictDto
export type Cms = CmsDto
