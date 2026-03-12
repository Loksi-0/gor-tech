export type Registration = {
  type?: 'individual' | 'legal'
  name?: string
  email?: string
  phone?: string
  password?: string
  inn?: string
}

export type Login = {
  email?: string
  password?: string
}

export type Delete = {
  email?: string
  userId?: string
}

export type ChangeRole = {
  email?: string
  userId?: string
  newRole?: 'user' | 'manager'
}
