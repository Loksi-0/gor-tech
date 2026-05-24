import { CmsService } from '@/api/services'
import styles from './Contacts.module.scss'
import cx from 'clsx'
import catchError from '@/shared/functions/catchError'
import ErrorMessage from '@/components/ErrorMessage'

const Contacts = catchError(
  async () => {
    const cms = await CmsService.get()

    return (
      <section className={cx(styles.contacts, 'container')}>
        <div className={styles.contacts__text}>
          <h3>Остались вопросы? Напишите нам</h3>
          <p>по любым деловым вопросам</p>
        </div>
        <a
          href={`mailto:${cms.email}`}
          className={styles.contacts__body}
        >
          <h2 className={styles.contacts__email}>{cms.email}</h2>
        </a>
      </section>
    )
  },
  () => {
    return (
      <section className={cx(styles.contacts, 'container')}>
        <div className={styles.contacts__text}>
          <h3>Остались вопросы? Напишите нам</h3>
          <p>по любым деловым вопросам</p>
        </div>
        <div className={styles.contacts__body}>
          <ErrorMessage name='email' />
        </div>
      </section>
    )
  }
)

export default Contacts
