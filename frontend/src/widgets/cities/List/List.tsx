import catchError from '@/shared/functions/catchError'
import { CmsService } from '@/api/services'
import ClientList from './ClientList'
import ErrorMessage from '@/components/ErrorMessage'

const List = catchError(
  async () => {
    const cms = await CmsService.get()

    return <ClientList cities={cms.cities} />
  },
  () => {
    return <ErrorMessage name='доступные города' />
  }
)

export default List
