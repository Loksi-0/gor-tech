import { CategoriesService } from '@/api/services'
import { QUERY_KEYS } from '@/constants'
import { useQuery } from '@tanstack/react-query'

export const useCategories = () => {
  const response = useQuery({
    queryKey: [QUERY_KEYS.CATEGORIES],
    queryFn: CategoriesService.getAll,
    retry: true,
    staleTime: Infinity
  })

  return response
}
