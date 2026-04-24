import { makeAutoObservable } from 'mobx'

class CitiesStore {
  search = ''

  constructor() {
    makeAutoObservable(this)
  }

  setCityCearch = (value: string) => {
    this.search = value
  }

  compareSearch = (value: string) => {
    return value.toLowerCase().trim().includes(this.search.toLowerCase().trim())
  }
}

export const citiesStore = new CitiesStore()
