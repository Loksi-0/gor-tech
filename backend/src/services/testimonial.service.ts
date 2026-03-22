import Testimonial from '../models/Testimonial.js'
import TestimonialDto from '../dtos/testimonialDto.js'
import type { TestimonialSchema } from '../validation/index.js'
import apiError from '../helpers/apiError.js'
import ERROR_CODES from '../../shared/constants/errorCodes.js'

class TestimonialService {
  getAll = async () => {
    const testimonials = await Testimonial.find()
    const testimonialsDto = testimonials.map(
      (testimonial) => new TestimonialDto(testimonial)
    )

    return testimonialsDto
  }

  getOne = async (id: string) => {
    const testimonial = await Testimonial.findById(id)

    if (!testimonial) {
      return apiError(ERROR_CODES.TESTIMONIAL.NOT_FOUND, 'Отзыв не найден')
    }

    const testimonialDto = new TestimonialDto(testimonial)

    return testimonialDto
  }

  create = async (data: TestimonialSchema.Create) => {
    const testimonial = await Testimonial.create(data)
    const testimonialDto = new TestimonialDto(testimonial)

    return testimonialDto
  }
}

export default new TestimonialService()
