/* eslint-disable no-unused-vars */
'use client'

import { type Dispatch, type RefObject, type SetStateAction } from 'react'

type Options = {
  onlyWidth?: boolean
  onlyHeight?: boolean
}

const useAnimate = (ref: RefObject<HTMLElement | null>, options?: Options) => {
  const onAllAction = (
    action: ((...args: unknown[]) => unknown) | undefined
  ) => {
    if (!ref.current || !action) {
      return
    }

    const element = ref.current

    const initialWidth = element.clientWidth
    const initialHeight = element.clientHeight

    action()

    requestAnimationFrame(() => {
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
  const onWidthAction = (
    action: ((...args: unknown[]) => unknown) | undefined
  ) => {
    if (!ref.current || !action) {
      return
    }

    const element = ref.current
    const initialWidth = element.clientWidth

    action()

    requestAnimationFrame(() => {
      const updatedWidth = element.clientWidth
      element.style.width = `${String(initialWidth)}px`

      requestAnimationFrame(() => {
        element.style.width = `${String(updatedWidth)}px`
      })
    })

    setTimeout(() => {
      element.style.width = 'auto'
    }, 300)
  }
  const onHeightAction = (
    action: ((...args: unknown[]) => unknown) | undefined
  ) => {
    if (!ref.current || !action) {
      return
    }

    const element = ref.current
    const initialHeight = element.clientHeight

    action()

    requestAnimationFrame(() => {
      const updatedHeight = element.clientHeight
      element.style.height = `${String(initialHeight)}px`

      requestAnimationFrame(() => {
        element.style.height = `${String(updatedHeight)}px`
      })
    })

    setTimeout(() => {
      element.style.height = 'auto'
    }, 300)
  }

  const expand = (
    isExpanded: boolean,
    setIsExpanded: Dispatch<SetStateAction<boolean>>
  ) => {
    if (!ref.current) {
      return
    }

    const element = ref.current

    if (isExpanded) {
      element.style.height = '300px'
    } else {
      const scrollHeight = element.scrollHeight
      element.style.height = `${String(scrollHeight)}px`
    }

    setIsExpanded((prev) => !prev)
  }

  let onAction = onAllAction
  if (options) {
    if (options.onlyHeight) {
      onAction = onHeightAction
    } else if (options.onlyWidth) {
      onAction = onWidthAction
    }
  } else {
    onAction = onAllAction
  }

  return {
    onAction,
    expand
  }
}

export default useAnimate
