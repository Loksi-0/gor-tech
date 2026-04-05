import styles from './Skeleton.module.scss'

type SkeletonProps = {
  width: number
  height: number
  borderRadius?: number
  style?: Record<string, string>
}

const Skeleton = (props: SkeletonProps) => {
  const { width, height, borderRadius = 10, style } = props

  return (
    <div
      className={styles.skeleton}
      style={{
        width,
        height,
        borderRadius,
        ...style
      }}
    ></div>
  )
}

export default Skeleton
