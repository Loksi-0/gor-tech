import dynamic from 'next/dynamic'
import Skeleton from '@/components/Skeleton'

const Map = dynamic(() => import('./Map'), {
  ssr: false,
  loading: () => (
    <Skeleton
      width='100%'
      height={600}
    />
  )
})

export default Map
