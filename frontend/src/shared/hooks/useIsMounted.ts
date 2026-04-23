import { useEffect, useState } from 'react'

const useIsMounted = () => {
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    const onMount = () => {
      setIsMounted(true)
    }

    onMount()
  }, [])

  return {
    isMounted
  }
}

export default useIsMounted
