'use client'

import dynamic from 'next/dynamic'

const TariffsMap = dynamic(() => import('./TariffsMap'), {
  ssr: false
})

export default TariffsMap
