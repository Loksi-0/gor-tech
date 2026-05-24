import type { PlainOrder } from './types/entities'

export const PAGES = {
  HOME: '/',
  CATALOG: '/catalog',
  CITIES: '/cities',
  PRIVACY_POLICY: '/privacy-policy',
  OFFER: '/offer',
  CONTACTS: '/contacts',
  ORDER: '/order',
  LOGIN: '/login',
  REGISTRATION: '/registration',
  VERIFICATION: '/verification',
  ACCOUNT: '/account',
  CODE_LOGIN: '/code-login',

  ADMIN: '/admin'
}

export const ADMIN_PAGES = {
  ORDERS: '/admin/orders',
  CALLS: '/admin/calls',
  CATEGORIES: '/admin/categories',
  PRODUCTS: '/admin/products',
  TARIFFS: '/admin/tariffs',
  USERS: '/admin/users',
  MANAGERS: '/admin/managers',
  CMS: '/admin/cms'
}

export const API = {
  URL: 'http://localhost:5000/api'
}

export const QUERY_KEYS = {
  ME: ['me'],
  USERS: ['users'],
  MANAGERS: ['managers'],
  ORDERS: ['orders'],
  USER_ORDERS: ['orders', 'user'],
  ACTIVE_ORDERS: ['orders', 'active'],
  CATEGORIES: ['categories'],
  PRODUCTS: ['products'],
  DISTRICTS: ['districts'],
  TARIFFS: ['tariffs'],
  CALLS: ['calls'],
  ACTIVE_CALLS: ['calls', 'active'],
  CMS: ['cms'],

  CATEGORY: (key: unknown) => ['categories', key],
  ORDER: (key: unknown) => ['orders', key],
  PRODUCT: (key: unknown) => ['products', key],
  TARIFF: (key: unknown) => ['products', key]
}

export const STATUS_FLOW: Record<PlainOrder['status'], PlainOrder['status'][]> =
  {
    new: ['confirmed', 'canceled'],
    confirmed: ['waiting-for-payment', 'canceled'],
    'waiting-for-payment': ['paid', 'canceled'],
    paid: ['working', 'canceled'],
    working: ['finished'],
    finished: [],
    canceled: []
  }

export const CSS_VARIABLES = {
  COLOR: {
    white: '#ffffff',
    light: '#f9f9f9',
    light10: '#879aa9',

    dark: '#333333',
    dark10: '#7a7a7a',

    gray: '#a5a5a5',
    gray10: '#e1e1e1',

    accent: '#f5a623',
    accent10: '#fffcf7',

    blue: '#1a3e5c',
    blue10: '#264864',
    lightBlue: '#88cfe7',
    indigo: '#739bd4',
    red: '#de6656',
    red10: '#ffe6e4',
    green: '#7fcd79',
    link: '#3b47e9'
  }
}
