'use client'

import { TestimonialsService } from '@/api/services'
import { useMutation } from '@tanstack/react-query'

const useCreateTestimonial = () => {
  const response = useMutation({
    mutationFn: TestimonialsService.create
  })

  return response
}

export default useCreateTestimonial
