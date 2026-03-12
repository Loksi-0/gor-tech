import type { TestimonialDocument } from '../models/Testimonial.js'

class TestimonialDto {
  id: string
  name: string
  content: string
  createdAt: Timestamp
  updatedAt: Timestamp

  constructor(model: TestimonialDocument) {
    this.id = model._id.toString()
    this.name = model.name
    this.content = model.content
    this.createdAt = model.createdAt.getTime()
    this.updatedAt = model.updatedAt.getTime()
  }
}

export default TestimonialDto
