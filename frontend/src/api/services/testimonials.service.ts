import extendApi from '@/shared/functions/extendApi'
import type validation from '@/types/apiData'
import type { apiResponse } from '@/types/apiData'

const testimonials = extendApi('/testimonial')
type TestimonialResponse = apiResponse['Testimonial']

export const getAll = () => {
  return testimonials.get<TestimonialResponse['getAll']>('/')
}

export const getOne = (id: string) => {
  return testimonials.get<TestimonialResponse['getOne']>(`/${id}`)
}

export const create = (data: validation.TestimonialSchema.Create) => {
  return testimonials.post<TestimonialResponse['create']>('/', data)
}
