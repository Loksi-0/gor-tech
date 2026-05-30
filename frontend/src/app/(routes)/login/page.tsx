import FormPageLayout from '@/layouts/FormPageLayout'
import Form from '@/widgets/login'

export const dynamic = 'force-dynamic'

const Login = () => {
  return (
    <FormPageLayout>
      <Form />
    </FormPageLayout>
  )
}

export default Login
