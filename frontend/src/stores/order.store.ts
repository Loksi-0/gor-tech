import isClient from '@/shared/functions/isClient'
import type { Tariff } from '@/types/entities'
import { makeAutoObservable, observable } from 'mobx'
import { makePersistable } from 'mobx-persist-store'

type OrderingProduct = {
  id: string
  amount: number
}

class OrderStore {
  products = observable.array<OrderingProduct>()
  tariff: Tariff | null = null

  constructor() {
    if (!isClient) {
      return
    }

    makeAutoObservable(this)
    void makePersistable(this, {
      name: 'OrderStore',
      properties: ['products'],
      storage: window.localStorage
    })
  }

  getProduct = (productId: string) => {
    return this.products.find((p) => p.id === productId)
  }

  addProduct = (productId: string) => {
    const existing = this.getProduct(productId)

    if (existing) {
      existing.amount++
    } else {
      this.products.push({
        id: productId,
        amount: 1
      })
    }
  }

  deleteProduct = (productId: string) => {
    const id = this.products.findIndex((p) => p.id === productId)

    if (id !== -1) {
      this.products.splice(id, 1)
    }
  }

  setProducts = (products: OrderingProduct[]) => {
    this.products.replace(products)
  }

  clearProducts = () => {
    this.products.clear()
  }

  increase = (productId: string) => {
    const product = this.getProduct(productId)

    if (product) {
      product.amount++
    }
  }

  decrease = (productId: string) => {
    const product = this.getProduct(productId)

    if (product) {
      if (product.amount - 1 < 1) {
        this.deleteProduct(product.id)
      } else {
        product.amount--
      }
    }
  }

  setTariff = (tariff: Tariff | null) => {
    this.tariff = tariff
  }

  getTariff = () => {
    return this.tariff
  }

  clearTariff = () => {
    this.tariff = null
  }
}

export const orderStore = new OrderStore()
