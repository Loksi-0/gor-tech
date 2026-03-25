import api from '@/api/axios.config'
import axios from 'axios'

const extendApi = (path: string) => {
  const instance = axios.create({
    ...api.defaults,
    baseURL: `${String(api.defaults.baseURL)}/${path}`
  })

  instance.interceptors.request = api.interceptors.request
  instance.interceptors.response = api.interceptors.response

  return instance
}

export default extendApi
