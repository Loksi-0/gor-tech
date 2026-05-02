import PageLayout from '@/layouts/PageLayout'
import Orders from '@/widgets/account/Orders'
import User from '@/widgets/account/User'

export const dynamic = 'force-dynamic'

const Account = () => {
  return (
    <PageLayout>
      <User />
      <Orders />
    </PageLayout>
  )
}

export default Account
