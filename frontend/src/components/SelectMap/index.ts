import dynamic from 'next/dynamic'

const SelectMap = dynamic(() => import('./SelectMap'), {
  ssr: false
})

export default SelectMap
