export type CreateProduct = {
  name?: string
  category?: string
  value?: number
  specs?: { name: string; value: unknown }[]
  amount?: number
}

export type UpdateProduct = {
  id?: string
  updates?: {
    name?: string
    category?: string
    value?: number
    specs?: { name: string; value: unknown }[]
    amount?: number
  }
}

export type DeleteProduct = {
  id?: string
}
