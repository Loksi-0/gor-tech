import PageLayout from '@/layouts/PageLayout'
import Orders from '@/widgets/account/Orders'
import User from '@/widgets/account/User'

const Account = () => {
  return (
    <PageLayout>
      <User />
      <Orders />
    </PageLayout>
  )
}

export default Account
