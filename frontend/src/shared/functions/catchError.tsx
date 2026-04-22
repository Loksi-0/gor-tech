/* eslint-disable @typescript-eslint/no-explicit-any */
import type { JSX } from 'react'

const catchError = (
  // eslint-disable-next-line no-unused-vars
  Component: (...props: any) => Promise<JSX.Element>,
  ErrorComponent: () => JSX.Element
) => {
  return async (props: any) => {
    try {
      return await Component(props)
    } catch {
      return <ErrorComponent />
    }
  }
}

export default catchError
