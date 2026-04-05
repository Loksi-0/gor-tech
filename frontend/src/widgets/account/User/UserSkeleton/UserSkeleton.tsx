import Skeleton from '@/components/Skeleton'
import styles from './UserSkeleton.module.scss'

const UserSkeleton = () => {
  return (
    <div className={styles.skeleton}>
      <Skeleton
        width={300}
        height={40}
      />
      <div className={styles.skeleton__content}>
        <Skeleton
          width={150}
          height={25}
        />
        <Skeleton
          width={250}
          height={25}
        />
        <Skeleton
          width={200}
          height={25}
        />
        <Skeleton
          width={180}
          height={25}
        />
      </div>
    </div>
  )
}

export default UserSkeleton
