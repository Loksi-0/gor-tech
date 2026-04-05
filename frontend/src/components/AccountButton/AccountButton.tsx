import Button from '@/components/Button'
import { PAGES } from '@/constants'

const AccountButton = () => {
  return (
    <Button
      color='filled'
      small
      navigate={PAGES.LOGIN}
    >
      Войти
    </Button>
  )
}

export default AccountButton
