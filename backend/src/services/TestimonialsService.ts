import { HTTPException } from 'hono/http-exception'
import Testimonial from '../models/Testimonial.js'
import TestimonialDto from '../dtos/testimonialDto.js'

class TestimonialsService {
  getAll = async () => {
    const testimonials = await Testimonial.find()
    const testimonialsDto = testimonials.map(
      (testimonial) => new TestimonialDto(testimonial)
    )

    return testimonialsDto
  }

  getOne = async (id?: string) => {
    if (!id) {
      throw new HTTPException(400, { message: 'id не указан' })
    }

    const testimonial = await Testimonial.findById(id)

    if (!testimonial) {
      throw new HTTPException(404, { message: 'Отзыв не найден' })
    }

    const testimonialDto = new TestimonialDto(testimonial)

    return testimonialDto
  }

  create = async (name?: string, content?: string) => {
    if (!name || !content) {
      throw new HTTPException(400, {
        message: 'Имя или содержание отзыва не указано'
      })
    }

    const testimonial = await Testimonial.create({ name, content })
    const testimonialDto = new TestimonialDto(testimonial)

    return testimonialDto
  }
}

export default new TestimonialsService()
