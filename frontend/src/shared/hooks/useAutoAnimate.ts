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
    const prevWidth = element.clientWidth + 1

    element.style.height = 'auto'
    element.style.width = 'auto'

    const newHeight = element.clientHeight
    const newWidth = element.clientWidth + 1

    element.style.height = `${String(prevHeight)}px`
    element.style.width = `${String(prevWidth)}px`

    requestAnimationFrame(() => {
      element.style.height = `${String(newHeight)}px`
      element.style.width = `${String(newWidth)}px`
    })
  }, trackFields)

  return ref
}

export default useAutoAnimate
