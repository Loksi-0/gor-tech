'use client'

import { useEffect, useRef } from 'react'

const useAutoAnimate = <T extends HTMLElement>(
  trackField: string | undefined
) => {
  const ref = useRef<T | null>(null)
  const initialHeight = useRef<number | null>(null)

  useEffect(() => {
    if (!ref.current) {
      return
    }

    const height = ref.current.clientHeight
    initialHeight.current = height
    ref.current.style.height = `${String(height)}px`
  }, [])

  useEffect(() => {
    if (!ref.current || !initialHeight.current) {
      return
    }

    const element = ref.current

    const newHeight = trackField ? element.scrollHeight : initialHeight.current
    element.style.height = `${String(newHeight)}px`
  }, [trackField])

  return ref
}

export default useAutoAnimate
