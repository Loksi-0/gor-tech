'use client'

import { useEffect, useRef } from 'react'

const useAutoAnimate = <T extends HTMLElement = HTMLDivElement>(
  trackFields: unknown[]
) => {
  const ref = useRef<T | null>(null)

  useEffect(() => {
    if (!ref.current) {
      return
    }

    const element = ref.current
    const prevHeight = element.clientHeight

    element.style.height = 'auto'
    const newHeight = element.clientHeight

    element.style.height = `${String(prevHeight)}px`

    requestAnimationFrame(() => {
      element.style.height = `${String(newHeight)}px`
    })
  }, trackFields)

  return ref
}

export default useAutoAnimate
