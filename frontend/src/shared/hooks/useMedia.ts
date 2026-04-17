'use client'

import useWindow from './useWindow'

const useMedia = () => {
  const { screenSize } = useWindow()

  if (!screenSize) {
    return {
      isMobileSmall: false,
      isMobile: false,
      isTablet: false,
      isLaptopSmall: false,
      isLaptop: false,
      isDesktop: false
    }
  }

  const isMobileSmall = screenSize <= 480
  const isMobile = screenSize <= 830 && screenSize > 480
  const isTablet = screenSize <= 1024 && screenSize > 830
  const isLaptopSmall = screenSize <= 1150 && screenSize > 1024
  const isLaptop = screenSize <= 1440 && screenSize > 1150
  const isDesktop = screenSize > 1440

  return {
    isMobileSmall,
    isMobile,
    isTablet,
    isLaptopSmall,
    isLaptop,
    isDesktop
  }
}

export default useMedia
