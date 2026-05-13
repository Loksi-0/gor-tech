import { Thumbmark, type optionsInterface } from '@thumbmarkjs/thumbmarkjs'
import { toast } from 'sonner'

const fingerprintConfig: optionsInterface = {
  include: [
    'architecture',
    'hardware_concurrency',
    'device_memory',
    'gpu_renderer',
    'platform',
    'touch_support',
    'canvas',
    'webgl',
    'system.browser.name'
  ],
  stabilize: []
}

const t = new Thumbmark(fingerprintConfig)

const generateFingerprint = async () => {
  const fingerprint = await t.get()

  if (fingerprint.error) {
    const error = fingerprint.error.reduce(
      (acc, element) => element.message,
      ''
    )
    toast.error(error)
    throw new Error('Ошибка при генерации fingerprint')
  }

  return fingerprint
}

export default generateFingerprint
