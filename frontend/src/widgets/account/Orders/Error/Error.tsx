import styles from './Error.module.scss'
import ErrorMessage from '@/components/ErrorMessage'

const Error = () => {
  return (
    <div className={styles.error}>
      <ErrorMessage name='заявки' />
    </div>
  )
}

export default Error
