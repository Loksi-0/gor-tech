import { type HydratedDocument, Schema, model } from 'mongoose'

const Testimonial = new Schema(
  {
    name: { type: String, required: true },
    content: { type: String, required: true }
  },
  {
    timestamps: true
  }
)

type ITestimonial = {
  name: string
  content: string
  createdAt: Date
  updatedAt: Date
}

export type TestimonialDocument = HydratedDocument<ITestimonial>

export default model('Testimonial', Testimonial)
