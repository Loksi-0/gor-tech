import type { PropsWithChildren } from 'react'
import styles from './Comment.module.scss'

const Comment = ({ children }: PropsWithChildren) => {
  return (
    <div className={styles.comment}>
      <p>{children}</p>
    </div>
  )
}

export default Comment
