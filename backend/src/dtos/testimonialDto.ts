import type { TestimonialDocument } from '../models/Testimonial.js'
import type { Timestamp } from '../types/globals.js'

class TestimonialDto {
  id: string
  name: string
  content: string
  rating: number
  createdAt: Timestamp
  updatedAt: Timestamp

  constructor(model: TestimonialDocument) {
    this.id = model._id.toString()
    this.name = model.name
    this.content = model.content
    this.rating = model.rating
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default TestimonialDto
