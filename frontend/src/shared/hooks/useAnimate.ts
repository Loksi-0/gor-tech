'use client'

import type { RefObject } from 'react'

const useAnimate = (
  ref: RefObject<HTMLElement | null>,
  action: (() => unknown) | undefined
) => {
  if (!ref.current || !action) {
    return
  }

  const element = ref.current

  const initialWidth = element.clientWidth
  const initialHeight = element.clientHeight

  action()

  requestAnimationFrame(() => {
    if (!element) {
      return
    }

    const updatedWidth = element.clientWidth
    const updatedHeight = element.clientHeight

    element.style.width = `${String(initialWidth)}px`
    element.style.height = `${String(initialHeight)}px`

    requestAnimationFrame(() => {
      element.style.width = `${String(updatedWidth)}px`
      element.style.height = `${String(updatedHeight)}px`
    })
  })

  setTimeout(() => {
    element.style.width = 'auto'
    element.style.height = 'auto'
  }, 300)
}

export default useAnimate
