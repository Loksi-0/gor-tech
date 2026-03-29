import type { JSX } from 'react'

const catchError = (
  Component: () => Promise<JSX.Element>,
  ErrorComponent: () => JSX.Element
) => {
  return async () => {
    try {
      return await Component()
    } catch {
      return <ErrorComponent />
    }
  }
}

export default catchError
