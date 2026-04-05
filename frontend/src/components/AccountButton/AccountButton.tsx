import Authorized from '@/components/AccountButton/Authorized'
import Button from '@/components/Button'
import { PAGES } from '@/constants'
import getAuthCookie from '@/shared/functions/getAuthCookie'

const AccountButton = async () => {
  const { isAuth } = await getAuthCookie()

  if (isAuth) {
    return <Authorized />
  }

  return (
    <Button
      color='filled'
      navigate={PAGES.LOGIN}
      small
    >
      Войти
    </Button>
  )
}

export default AccountButton
