import { HTTPException } from 'hono/http-exception'
import Testimonial from '../models/Testimonial.js'
import TestimonialDto from '../dtos/testimonialDto.js'
import type { TestimonialSchema } from '../validation/index.js'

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
      throw new HTTPException(404, { message: 'Отзыв не найден' })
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
