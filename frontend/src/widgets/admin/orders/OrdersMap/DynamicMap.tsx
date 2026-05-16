import dynamic from 'next/dynamic'

const DynamicMap = dynamic(() => import('./OrdersMap'), {
  ssr: false
})

export default DynamicMap
