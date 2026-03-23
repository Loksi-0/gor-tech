import Counter from '../models/Counter.js'

export const getNextOrderNumber = async () => {
  const counter = await Counter.findOneAndUpdate(
    { name: 'orderCounter' },
    { $inc: { seq: 1 } },
    { upsert: true, new: true }
  )

  const number = String(counter.seq).padStart(7, '0')

  return number
}
