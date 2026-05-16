import { getPayload } from '@/shared/functions/getPayload'
import styles from './AdminPageLayout.module.scss'
import type { PropsWithChildren } from 'react'
import Aside from './Aside'

const AdminPageLayout = async ({ children }: PropsWithChildren) => {
  const payload = await getPayload()

  if (!payload) {
    return null
  }

  return (
    <main className={styles.layout}>
      <Aside role={payload.role} />
      <div className={styles.layout__body}>{children}</div>
    </main>
  )
}

export default AdminPageLayout
