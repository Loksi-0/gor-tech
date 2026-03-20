import {
  type HydratedDocument,
  type InferSchemaType,
  Schema,
  model
} from 'mongoose'

const Testimonial = new Schema(
  {
    name: { type: String, required: true },
    content: { type: String, required: true },
    rating: { type: Number, enum: [1, 2, 3, 4, 5], required: true }
  },
  {
    timestamps: true
  }
)

type ITestimonial = InferSchemaType<typeof Testimonial>
export type TestimonialDocument = HydratedDocument<ITestimonial>

export default model('Testimonial', Testimonial)
