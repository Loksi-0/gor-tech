'use client'

import { useRef, useState } from 'react'

const useModal = (onClose: () => void) => {
  const [isClosing, setIsClosing] = useState(false)
  const overlayRef = useRef(null)
  const containerRef = useRef(null)

  const closeModal = () => {
    setIsClosing(true)

    setTimeout(() => {
      setIsClosing(false)
      onClose()
    }, 300)
  }

  return {
    isClosing,
    overlayRef,
    containerRef,
    closeModal
  }
}

export default useModal
