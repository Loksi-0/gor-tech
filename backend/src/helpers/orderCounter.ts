import Counter from '../models/Counter.js'

export const getNextOrderNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { name: 'order-counter' },
    { $inc: { seq: 1 } },
    { upsert: true, returnDocument: 'after' }
  )

  const number = String(counter.seq).padStart(7, '0')

  return number
}
