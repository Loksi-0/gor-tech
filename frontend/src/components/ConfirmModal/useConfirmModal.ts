'use client'

import { useRef, useState } from 'react'

const useConfirmModal = () => {
  const [isClosing, setIsClosing] = useState(false)

  const overlayRef = useRef(null)

  const action = (func: () => void) => {
    setIsClosing(true)

    setTimeout(() => {
      setIsClosing(false)
      func()
    }, 300)
  }

  return {
    overlayRef,
    action,
    isClosing
  }
}

export default useConfirmModal
