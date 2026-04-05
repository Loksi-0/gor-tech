import { Thumbmark } from '@thumbmarkjs/thumbmarkjs'
import { toast } from 'sonner'

const fingerprintConfig = {
  include: [
    'architecture',
    'hardware_concurrency',
    'device_memory',
    'gpu_renderer',
    'platform',
    'touch_support',
    'canvas',
    'webgl'
  ]
}

const t = new Thumbmark(fingerprintConfig)

const generateFingerprint = async () => {
  const fingerprint = await t.get()

  if (fingerprint.error) {
    console.log(fingerprint.error)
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
