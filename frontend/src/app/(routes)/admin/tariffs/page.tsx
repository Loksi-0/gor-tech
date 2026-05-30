import AdminPageLayout from '@/layouts/AdminPageLayout'
import TariffsList from '@/widgets/admin/tariffs/TariffsList'
import TariffsMap from '@/widgets/admin/tariffs/TariffsMap'

export const dynamic = 'force-dynamic'

const Tariffs = () => {
  return (
    <AdminPageLayout>
      <TariffsMap />
      <TariffsList />
    </AdminPageLayout>
  )
}

export default Tariffs
